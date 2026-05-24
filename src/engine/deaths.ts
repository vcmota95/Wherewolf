import type { GameState, Player } from "../types.js";
import { getCharacter } from "../data/characters/index.js";
import { Rng } from "../rng.js";
import { abilityWorks, addStatus, hasStatus } from "./status.js";
import { aliveCount, aliveNeighbours, getPlayer, seatingOrder } from "./util.js";
import { pushDecision, pushEvent } from "./log.js";

export type DeathCause = "demon" | "minion" | "execution" | "ability" | "linked" | "other";

export interface KillSource {
  cause: DeathCause;
  /** Character id responsible (for logging / triggers). */
  characterId?: string;
}

/**
 * Low-level: mark a player dead, grant their ghost vote, log it, and fire any
 * death-triggered consequences (Grandmother link, demon death → Scarlet Woman).
 * Does NOT apply protection — callers must check protection first.
 */
export function killPlayer(
  state: GameState,
  rng: Rng,
  player: Player,
  source: KillSource,
  opts: { skipDemonDeath?: boolean } = {}
): void {
  if (!player.alive) return;
  player.alive = false;
  player.ghostVoteAvailable = true;

  // Night deaths are announced together at dawn.
  if (state.phase === "night" && !state.pendingDeaths.includes(player.id)) {
    state.pendingDeaths.push(player.id);
  }

  const def = getCharacter(player.characterId);
  pushEvent(state, "death", `${player.name} (${def.name}) died.`, {
    publicKnowledge: false,
    data: { playerId: player.id, cause: source.cause },
  });

  // Demon death → the Scarlet Woman may catch the Demon.
  if (def.type === "demon" && !opts.skipDemonDeath) {
    handleDemonDeath(state, rng, player);
  }

  // Grandmother link: if the grandchild was killed by the Demon, Grandmother dies too.
  if (source.cause === "demon") {
    handleGrandmotherLink(state, rng, player);
  }
}

/**
 * Attempt to kill a player via a NIGHT source (Demon/Minion ability). Applies
 * all relevant protections. Returns true if the player actually died.
 */
export function resolveNightKill(
  state: GameState,
  rng: Rng,
  targetId: string,
  source: KillSource
): boolean {
  let target = getPlayer(state, targetId);
  if (!target.alive) return false;

  // Mayor "bounce": the Demon's attack on the Mayor may be redirected.
  if (
    source.cause === "demon" &&
    target.characterId === "mayor" &&
    abilityWorks(target)
  ) {
    const candidates = state.players.filter(
      (p) => p.alive && p.id !== target.id && getCharacter(p.characterId).type !== "demon"
    );
    if (candidates.length > 0 && rng.chance(0.5)) {
      const redirected = rng.pick(candidates)!;
      pushDecision(
        state,
        "mayor-bounce",
        `Mayor attacked: redirected the death to ${redirected.name}.`,
        redirected.id,
        candidates.map((c) => c.id)
      );
      target = redirected;
    }
  }

  if (source.cause === "demon" && demonKillBlocked(state, target)) {
    pushEvent(state, "protected", `${target.name} was protected from the Demon.`, {
      publicKnowledge: false,
    });
    return false;
  }

  // Sailor cannot die while sober; Fool survives its first death.
  if (genericDeathBlocked(state, target)) return false;

  killPlayer(state, rng, target, source);
  return true;
}

/** Resolve an execution death, applying execution-specific protections. */
export function resolveExecutionDeath(state: GameState, rng: Rng, targetId: string): boolean {
  const target = getPlayer(state, targetId);
  if (!target.alive) return false;

  // Devil's Advocate: a marked player survives execution.
  if (hasStatus(target, "protected") && target.statuses.some((s) => s.source === "devils-advocate")) {
    pushEvent(state, "protected", `${target.name} survived execution (Devil's Advocate).`, {
      publicKnowledge: false,
    });
    return false;
  }

  // Pacifist: an executed good player might not die (Storyteller's choice).
  if (target.alignment === "good" && pacifistInPlay(state) && rng.chance(0.5)) {
    pushDecision(state, "pacifist", `${target.name} (good) survived execution via Pacifist.`, true);
    pushEvent(state, "protected", `${target.name} survived execution (Pacifist).`, {
      publicKnowledge: false,
    });
    return false;
  }

  if (genericDeathBlocked(state, target)) return false;

  killPlayer(state, rng, target, { cause: "execution", characterId: target.characterId });
  return true;
}

// ---------------------------------------------------------------------------
// Protection helpers
// ---------------------------------------------------------------------------

/** Demon-specific protection: Monk/Innkeeper protection, Soldier, Tea Lady. */
function demonKillBlocked(state: GameState, target: Player): boolean {
  if (hasStatus(target, "protected")) return true; // Monk / Innkeeper
  if (hasStatus(target, "safe-from-demon")) return true; // (status form)
  if (target.characterId === "soldier" && abilityWorks(target)) return true;
  if (protectedByTeaLady(state, target)) return true;
  return false;
}

/** Death that applies regardless of source (Sailor immortality, Fool, Tea Lady). */
function genericDeathBlocked(state: GameState, target: Player): boolean {
  if (target.characterId === "sailor" && abilityWorks(target)) return true;
  if (protectedByTeaLady(state, target)) return true;
  if (target.characterId === "fool" && abilityWorks(target) && !hasStatus(target, "no-ability")) {
    addStatus(target, { type: "no-ability", source: "fool", reminderId: "fool-no-ability" });
    pushEvent(state, "protected", `${target.name} cheated death (Fool).`, { publicKnowledge: false });
    return true;
  }
  return false;
}

/** Tea Lady: if both her alive neighbours are good, those neighbours can't die. */
function protectedByTeaLady(state: GameState, target: Player): boolean {
  for (const tl of state.players) {
    if (tl.characterId !== "tea-lady" || !abilityWorks(tl)) continue;
    const neigh = aliveNeighbours(state, tl);
    if (neigh.length === 2 && neigh.every((n) => n.alignment === "good")) {
      if (neigh.some((n) => n.id === target.id)) return true;
    }
  }
  return false;
}

function pacifistInPlay(state: GameState): boolean {
  return state.players.some((p) => p.characterId === "pacifist" && abilityWorks(p));
}

// ---------------------------------------------------------------------------
// Triggered deaths
// ---------------------------------------------------------------------------

/** When the Demon dies, an eligible Scarlet Woman becomes the Demon. */
export function handleDemonDeath(state: GameState, rng: Rng, demon: Player): void {
  if (aliveCount(state, false) < 5) return; // Travellers don't count
  const sw = state.players.find(
    (p) => p.characterId === "scarlet-woman" && p.alive && abilityWorks(p)
  );
  if (!sw) return;
  const demonDef = getCharacter(demon.characterId);
  sw.characterId = demon.characterId;
  sw.believedCharacterId = demon.characterId;
  sw.alignment = "evil";
  addStatus(sw, { type: "custom", source: "scarlet-woman", reminderId: "sw-is-the-demon" });
  pushDecision(state, "scarlet-woman", `${sw.name} became the ${demonDef.name}.`, sw.id);
  pushEvent(state, "transform", `The Scarlet Woman became the ${demonDef.name}.`, {
    publicKnowledge: false,
    data: { playerId: sw.id },
  });
}

/** Grandmother dies if her grandchild is killed by the Demon. */
function handleGrandmotherLink(state: GameState, rng: Rng, victim: Player): void {
  for (const gm of state.players) {
    if (gm.characterId !== "grandmother" || !gm.alive || !abilityWorks(gm)) continue;
    const link = gm.statuses.find((s) => s.source === "grandmother" && s.data?.grandchildId);
    if (link && link.data?.grandchildId === victim.id) {
      pushEvent(state, "death", `${gm.name} (Grandmother) died of grief.`, {
        publicKnowledge: false,
      });
      killPlayer(state, rng, gm, { cause: "linked", characterId: "grandmother" });
    }
  }
}

/** Convenience: the living Demon player (if any). */
export function findDemon(state: GameState): Player | undefined {
  return seatingOrder(state).find((p) => getCharacter(p.characterId).type === "demon" && p.alive);
}
