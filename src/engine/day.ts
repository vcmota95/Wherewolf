import type { GameState, Nomination, WinResult } from "../types.js";
import { getCharacter } from "../data/characters/index.js";
import { Rng } from "../rng.js";
import { abilityWorks, addStatus, hasStatus, registersAsDemon, resolveRegistration } from "./status.js";
import { aliveCount, getPlayer } from "./util.js";
import { killPlayer, resolveExecutionDeath } from "./deaths.js";
import { pushEvent } from "./log.js";
import { checkMayorWin, checkWin, finish } from "./winConditions.js";

let nominationCounter = 0;

/** Votes needed for a nomination to put a player on the block: ≥ half the living. */
export function voteThreshold(state: GameState): number {
  return Math.ceil(aliveCount(state, true) / 2);
}

// ---------------------------------------------------------------------------
// Day lifecycle
// ---------------------------------------------------------------------------

/** Dawn: announce night deaths, reset day trackers, and start the day. */
export function beginDay(state: GameState, rng: Rng): WinResult | null {
  state.day += 1;
  state.phase = "day";
  state.nominations = [];
  state.onBlockPlayerId = null;
  state.onBlockVotes = 0;
  state.executionThisDay = null;
  state.nominatorsToday = [];
  state.nomineesToday = [];

  if (state.pendingDeaths.length === 0) {
    pushEvent(state, "dawn", "Dawn breaks. No one died in the night.", { publicKnowledge: true });
  } else {
    for (const id of state.pendingDeaths) {
      const p = getPlayer(state, id);
      pushEvent(state, "dawn", `${p.name} died in the night.`, {
        publicKnowledge: true,
        data: { playerId: id },
      });
    }
  }
  state.pendingDeaths = [];

  return checkWin(state);
}

// ---------------------------------------------------------------------------
// Nominations
// ---------------------------------------------------------------------------

export interface NominationResult {
  type: "nomination" | "virgin" | "blocked";
  nomination?: Nomination;
  /** A player executed immediately by the Virgin trigger. */
  executed?: string | null;
  message: string;
  win: WinResult | null;
}

export function nominate(
  state: GameState,
  rng: Rng,
  nominatorId: string,
  nomineeId: string
): NominationResult {
  if (state.phase !== "day") throw new Error("Nominations may only be made during the day.");
  const nominator = getPlayer(state, nominatorId);
  const nominee = getPlayer(state, nomineeId);

  if (!nominator.alive) throw new Error("Dead players cannot nominate.");
  if (state.nominatorsToday.includes(nominatorId)) throw new Error("That player has already nominated today.");
  if (state.nomineesToday.includes(nomineeId)) throw new Error("That player has already been nominated today.");

  state.nominatorsToday.push(nominatorId);
  state.nomineesToday.push(nomineeId);
  pushEvent(state, "nomination", `${nominator.name} nominates ${nominee.name}.`, {
    publicKnowledge: true,
    data: { nominatorId, nomineeId },
  });

  // Witch: a cursed player who nominates dies.
  if (nominator.statuses.some((s) => s.source === "witch" && s.data?.cursed)) {
    killPlayer(state, rng, nominator, { cause: "ability", characterId: "witch" });
    pushEvent(state, "death", `${nominator.name} died (Witch's curse).`, { publicKnowledge: true });
  }

  // Virgin: first nomination by a Townsfolk executes the nominator.
  if (nominee.characterId === "virgin" && abilityWorks(nominee) && !hasStatus(nominee, "no-ability")) {
    addStatus(nominee, { type: "no-ability", source: "virgin", reminderId: "virgin-no-ability" });
    const reg = resolveRegistration(state, nominator, rng);
    if (reg.type === "townsfolk") {
      execute(state, rng, nominatorId);
      pushEvent(state, "execution", `${nominator.name} was executed by the Virgin's power!`, {
        publicKnowledge: true,
      });
      return {
        type: "virgin",
        executed: nominatorId,
        message: `${nominator.name} nominated the Virgin and was executed.`,
        win: checkWin(state),
      };
    }
    return {
      type: "virgin",
      executed: null,
      message: `The Virgin was nominated, but ${nominator.name} is not a Townsfolk. Nothing happens.`,
      win: checkWin(state),
    };
  }

  const nomination: Nomination = {
    id: `n${nominationCounter++}`,
    nominatorId,
    nomineeId,
    votes: [],
    voteCount: 0,
    threshold: voteThreshold(state),
    onBlock: false,
    resolved: false,
  };
  state.nominations.push(nomination);
  return {
    type: "nomination",
    nomination,
    message: `${nominator.name} nominated ${nominee.name}. Call for votes.`,
    win: null,
  };
}

// ---------------------------------------------------------------------------
// Voting
// ---------------------------------------------------------------------------

/**
 * Resolve a nomination given the ids of every player voting in favour. Handles
 * dead players' single ghost vote and the Butler's master restriction, then
 * updates who (if anyone) is on the execution block.
 */
export function resolveNomination(
  state: GameState,
  rng: Rng,
  nominationId: string,
  votersInFavour: string[]
): Nomination {
  const nom = state.nominations.find((n) => n.id === nominationId);
  if (!nom) throw new Error(`Unknown nomination id: ${nominationId}`);
  if (nom.resolved) throw new Error("That nomination has already been resolved.");

  let counted = 0;
  nom.votes = [];
  for (const voterId of votersInFavour) {
    const voter = getPlayer(state, voterId);
    let counts = true;

    if (!voter.alive) {
      if (voter.ghostVoteAvailable) {
        voter.ghostVoteAvailable = false; // ghost vote is spent
      } else {
        counts = false;
      }
    }

    // Butler may only vote if their Master votes too.
    if (counts && voter.characterId === "butler" && abilityWorks(voter)) {
      const master = voter.statuses.find((s) => s.source === "butler" && s.type === "master");
      const masterId = master?.data?.masterId as string | undefined;
      if (masterId && !votersInFavour.includes(masterId)) counts = false;
    }

    nom.votes.push({ voterId, counted: counts });
    if (counts) counted++;
  }

  nom.voteCount = counted;
  nom.threshold = voteThreshold(state);

  if (counted >= nom.threshold) {
    if (counted > state.onBlockVotes) {
      state.onBlockPlayerId = nom.nomineeId;
      state.onBlockVotes = counted;
      nom.onBlock = true;
    } else if (counted === state.onBlockVotes) {
      // Tie at the top — no one is on the block unless later beaten.
      state.onBlockPlayerId = null;
    }
  }
  nom.resolved = true;

  const nominee = getPlayer(state, nom.nomineeId);
  pushEvent(
    state,
    "vote",
    `${nominee.name} received ${counted} vote(s) (needs ${nom.threshold}).${nom.onBlock ? " On the block." : ""}`,
    { publicKnowledge: true, data: { nominationId, counted, threshold: nom.threshold } }
  );
  return nom;
}

// ---------------------------------------------------------------------------
// Slayer (day ability)
// ---------------------------------------------------------------------------

export interface SlayerResult {
  used: boolean;
  died: boolean;
  targetId: string;
  message: string;
  win: WinResult | null;
}

export function useSlayer(state: GameState, rng: Rng, slayerId: string, targetId: string): SlayerResult {
  if (state.phase !== "day") throw new Error("The Slayer may only act during the day.");
  const slayer = getPlayer(state, slayerId);
  const target = getPlayer(state, targetId);

  // Only the genuine Slayer can really slay; a bluff is purely social.
  if (slayer.characterId !== "slayer") {
    return { used: false, died: false, targetId, message: `${slayer.name} is not the Slayer; nothing happens.`, win: null };
  }
  if (hasStatus(slayer, "used-day-ability")) {
    return { used: false, died: false, targetId, message: "The Slayer has already used their power.", win: null };
  }

  addStatus(slayer, { type: "used-day-ability", source: "slayer", reminderId: "slayer-no-ability" });

  let died = false;
  if (abilityWorks(slayer) && registersAsDemon(state, target, rng)) {
    killPlayer(state, rng, target, { cause: "ability", characterId: "slayer" });
    died = true;
    pushEvent(state, "slayer", `${slayer.name} slays ${target.name} — they were the Demon!`, {
      publicKnowledge: true,
    });
  } else {
    pushEvent(state, "slayer", `${slayer.name} targets ${target.name} with the Slayer's power — nothing happens.`, {
      publicKnowledge: true,
    });
  }
  return {
    used: true,
    died,
    targetId,
    message: died ? `${target.name} was the Demon and dies!` : `${target.name} is not the Demon.`,
    win: checkWin(state),
  };
}

// ---------------------------------------------------------------------------
// Execution & end of day
// ---------------------------------------------------------------------------

/** Execute a specific player (used by the block and the Virgin). */
function execute(state: GameState, rng: Rng, targetId: string): boolean {
  const target = getPlayer(state, targetId);
  state.executionThisDay = targetId;
  pushEvent(state, "execution", `${target.name} is executed.`, {
    publicKnowledge: true,
    data: { playerId: targetId },
  });

  // Saint: execution loses the game for the good team.
  if (target.characterId === "saint" && abilityWorks(target)) {
    resolveExecutionDeath(state, rng, targetId);
    finish(state, "evil", "The Saint was executed — Good loses!");
    return true;
  }

  const wasDemon = getCharacter(target.characterId).type === "demon";
  const died = resolveExecutionDeath(state, rng, targetId);

  // Minstrel: when a Minion is executed, everyone else is drunk until tomorrow's dusk.
  if (died && getCharacter(target.characterId).type === "minion") {
    const minstrel = state.players.find((p) => p.characterId === "minstrel" && p.alive && abilityWorks(p));
    if (minstrel) {
      for (const p of state.players) {
        if (p.id !== minstrel.id && !p.isTraveller) {
          addStatus(p, { type: "drunk", source: "minstrel", reminderId: "minstrel-drunk" });
        }
      }
    }
  }

  // Mastermind: if the Demon is executed and a healthy Mastermind lives, play on.
  if (wasDemon && died) {
    const stillDemon = state.players.some((p) => p.alive && getCharacter(p.characterId).type === "demon");
    const mm = state.players.find((p) => p.characterId === "mastermind" && p.alive && abilityWorks(p));
    if (!stillDemon && mm) state.mastermindGraceDay = true;
  }
  return died;
}

/** End the day: carry out the day's execution and evaluate end-of-day wins. */
export function endDay(state: GameState, rng: Rng): WinResult | null {
  if (state.phase !== "day") throw new Error("It is not currently day.");
  const graceAtStart = state.mastermindGraceDay;

  let executionOccurred = false;
  if (state.onBlockPlayerId) {
    execute(state, rng, state.onBlockPlayerId);
    executionOccurred = true;
  } else {
    pushEvent(state, "execution", "No one was executed today.", { publicKnowledge: true });
  }

  // Mastermind grace day resolution (the bonus day after the Demon was executed).
  if (graceAtStart) {
    state.mastermindGraceDay = false;
    if (executionOccurred && state.onBlockPlayerId) {
      const exec = getPlayer(state, state.onBlockPlayerId);
      const loser = exec.alignment;
      return finish(
        state,
        loser === "good" ? "evil" : "good",
        `Mastermind's last day: ${exec.name} was executed, so ${loser} loses.`
      );
    }
    return finish(state, "good", "Mastermind's last day passed with no execution — Good wins!");
  }

  // Vortox: a day with no execution hands victory to evil.
  if (!executionOccurred && vortoxActive(state)) {
    return finish(state, "evil", "A day passed with no execution while the Vortox reigns — Evil wins!");
  }

  const mayorWin = checkMayorWin(state, executionOccurred);
  if (mayorWin) return mayorWin;

  return checkWin(state);
}

function vortoxActive(state: GameState): boolean {
  return state.players.some((p) => p.characterId === "vortox" && p.alive && abilityWorks(p));
}
