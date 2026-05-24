import { getCharacter } from "../../data/characters/index.js";
import type { AbilityContext, AbilityDef, AbilityOutcome } from "./types.js";
import {
  abilityWorks,
  addStatus,
  hasStatus,
  isDroisoned,
  registersAsEvil,
} from "../status.js";
import { resolveNightKill, findDemon } from "../deaths.js";
import { seatDistance, seatNeighbours } from "../util.js";
import { charName, randomCharacterOfType } from "./helpers.js";
import type { Rng } from "../../rng.js";

const info = (text: string, data?: Record<string, unknown>): AbilityOutcome => ({ info: text, data });

// --- Townsfolk -------------------------------------------------------------

function clockmaker(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    return info(`The Demon is ${1 + rng.int(3)} step(s) from its nearest Minion.`, { fabricated: true });
  }
  const demon = state.players.find((p) => getCharacter(p.characterId).type === "demon");
  const minions = state.players.filter((p) => getCharacter(p.characterId).type === "minion");
  if (!demon || minions.length === 0) return info("No reading is possible.");
  const steps = Math.min(...minions.map((m) => seatDistance(state, demon, m)));
  return info(`The Demon is ${steps} step(s) from its nearest Minion.`, { steps });
}

function dreamer(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};
  const goodPick = () => randomCharacterOfType(state.edition, rng.chance(0.5) ? "townsfolk" : "outsider", rng);
  const evilPick = () => randomCharacterOfType(state.edition, rng.chance(0.5) ? "minion" : "demon", rng);

  let goodChar: string;
  let evilChar: string;
  if (!abilityWorks(player)) {
    goodChar = goodPick();
    evilChar = evilPick();
  } else if (target.alignment === "good") {
    goodChar = target.characterId;
    evilChar = evilPick();
  } else {
    evilChar = target.characterId;
    goodChar = goodPick();
  }
  return info(`${target.name} is either the ${charName(goodChar)} (good) or the ${charName(evilChar)} (evil).`, {
    goodChar,
    evilChar,
    targetId: target.id,
  });
}

function oracle(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    return info(`${rng.int(3)} of the dead are evil.`, { fabricated: true });
  }
  const count = state.players.filter((p) => !p.alive && registersAsEvil(state, p, rng)).length;
  return info(`${count} of the dead players are evil.`, { count });
}

function seamstress(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  addStatus(player, { type: "no-ability", source: "seamstress", reminderId: "seamstress-no-ability" });
  if (targets.length < 2) return info("You did not choose two players.");
  const same =
    !abilityWorks(player)
      ? rng.chance(0.5)
      : registersAsEvil(state, targets[0], rng) === registersAsEvil(state, targets[1], rng);
  return info(
    same ? `${targets[0].name} and ${targets[1].name} are the same alignment.` : `${targets[0].name} and ${targets[1].name} are different alignments.`,
    { same }
  );
}

function sage(ctx: AbilityContext): AbilityOutcome {
  const { state, rng } = ctx;
  const demon = findDemon(state);
  if (!demon) return info("You sense nothing.");
  const decoys = state.players.filter((p) => p.id !== demon.id && p.alive);
  const decoy = rng.pick(decoys);
  const pair = decoy ? rng.shuffle([demon, decoy]) : [demon];
  return info(`The Demon is one of: ${pair.map((p) => p.name).join(" or ")}.`, {
    playerIds: pair.map((p) => p.id),
  });
}

// --- Minions ---------------------------------------------------------------

function snakeCharmer(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  if (getCharacter(target.characterId).type !== "demon") return {};

  // Swap characters & alignments, then poison the new Demon (the Snake Charmer).
  const demonChar = target.characterId;
  target.characterId = "snake-charmer";
  target.believedCharacterId = "snake-charmer";
  target.alignment = "good";

  player.characterId = demonChar;
  player.believedCharacterId = demonChar;
  player.alignment = "evil";
  addStatus(player, { type: "poisoned", source: "snake-charmer", reminderId: "snake-poisoned" });
  return info(`You charmed the Demon — you are now the ${charName(demonChar)} (and poisoned).`, {
    becameDemon: true,
  });
}

function witch(ctx: AbilityContext): AbilityOutcome {
  const { state, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  // The Witch loses her ability when only 3 players are alive.
  if (state.players.filter((p) => p.alive).length <= 3) return {};
  addStatus(targets[0], { type: "custom", source: "witch", reminderId: "witch-cursed", data: { cursed: true } });
  return {};
}

// --- Demons ----------------------------------------------------------------

function simpleDemonKill(characterId: string, after?: (ctx: AbilityContext, rng: Rng) => void) {
  return (ctx: AbilityContext): AbilityOutcome => {
    const { state, rng, player, targets } = ctx;
    if (!abilityWorks(player) || !targets[0]) return {};
    resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId });
    if (after) after(ctx, rng);
    return {};
  };
}

function noDashii(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId: "no-dashii" });
  for (const n of seatNeighbours(state, player)) {
    if (getCharacter(n.characterId).type === "townsfolk") {
      addStatus(n, { type: "poisoned", source: "no-dashii", reminderId: "nodashii-poisoned" });
    }
  }
  return {};
}

export const SECTS_AND_VIOLETS_ABILITIES: AbilityDef[] = [
  { characterId: "clockmaker", firstNight: { resolve: clockmaker } },
  { characterId: "dreamer", firstNight: { resolve: dreamer }, otherNight: { resolve: dreamer } },
  { characterId: "snake-charmer", firstNight: { resolve: snakeCharmer }, otherNight: { resolve: snakeCharmer } },
  { characterId: "oracle", otherNight: { resolve: oracle } },
  {
    characterId: "seamstress",
    firstNight: { precondition: (c) => !hasStatus(c.player, "no-ability"), resolve: seamstress },
    otherNight: { precondition: (c) => !hasStatus(c.player, "no-ability"), resolve: seamstress },
  },
  {
    characterId: "sage",
    otherNight: {
      precondition: (c) => !c.player.alive && c.state.pendingDeaths.includes(c.player.id) && !isDroisoned(c.player),
      resolve: sage,
    },
  },
  { characterId: "witch", firstNight: { resolve: witch }, otherNight: { resolve: witch } },
  { characterId: "no-dashii", otherNight: { resolve: noDashii } },
  { characterId: "vortox", otherNight: { resolve: simpleDemonKill("vortox") } },
  { characterId: "fang-gu", otherNight: { resolve: simpleDemonKill("fang-gu") } },
  { characterId: "vigormortis", otherNight: { resolve: simpleDemonKill("vigormortis") } },
];
