import { getCharacter } from "../../data/characters/index.js";
import type { AbilityContext, AbilityDef, AbilityOutcome } from "./types.js";
import { abilityWorks, addStatus, hasStatus, removeStatusesFromSource } from "../status.js";
import { killPlayer, resolveNightKill } from "../deaths.js";
import { pushEvent } from "../log.js";
import { charName, randomCharacterOfType } from "./helpers.js";

const info = (text: string, data?: Record<string, unknown>): AbilityOutcome => ({ info: text, data });

// --- Townsfolk -------------------------------------------------------------

function grandmother(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  const goods = state.players.filter((p) => p.id !== player.id && p.alignment === "good");
  const child = rng.pick(goods);
  if (!child) return info("You have no grandchild.");
  removeStatusesFromSource(player, "grandmother");
  addStatus(player, {
    type: "custom",
    source: "grandmother",
    reminderId: "gm-grandchild",
    data: { grandchildId: child.id },
  });
  if (!abilityWorks(player)) {
    const other = rng.pick(goods.filter((g) => g.id !== child.id)) ?? child;
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info(`Your grandchild is ${other.name}, the ${charName(fake)}.`, { fabricated: true });
  }
  return info(`Your grandchild is ${child.name}, the ${charName(child.characterId)}.`, {
    playerId: child.id,
    characterId: child.characterId,
  });
}

function sailor(ctx: AbilityContext): AbilityOutcome {
  const { rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  // Either the Sailor or the chosen player is drunk until dusk.
  const victim = rng.chance(0.5) ? player : targets[0];
  addStatus(victim, { type: "drunk", source: "sailor", reminderId: "sailor-drunk" });
  return {};
}

function chambermaid(ctx: AbilityContext): AbilityOutcome {
  const { rng, player, targets, isFirstNight } = ctx;
  if (!abilityWorks(player)) {
    return info(`${rng.int(3)} of them woke tonight.`, { fabricated: true });
  }
  const count = targets.filter((t) => {
    const def = getCharacter(t.believedCharacterId);
    const order = isFirstNight ? def.firstNightOrder : def.otherNightOrder;
    return order > 0 && abilityWorks(t);
  }).length;
  return info(`${count} of those players woke tonight due to their ability.`, { count });
}

function innkeeper(ctx: AbilityContext): AbilityOutcome {
  const { rng, player, targets } = ctx;
  if (!abilityWorks(player)) return {};
  for (const t of targets) {
    addStatus(t, { type: "protected", source: "innkeeper", reminderId: "innkeeper-protected" });
  }
  const drunkOne = rng.pick(targets);
  if (drunkOne) addStatus(drunkOne, { type: "drunk", source: "innkeeper", reminderId: "innkeeper-drunk" });
  return {};
}

function exorcist(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  if (getCharacter(target.characterId).type === "demon") {
    // The Demon does not wake / kill tonight.
    addStatus(target, { type: "no-ability", source: "exorcist" });
    return info(`You chose the Demon — it will not kill tonight.`, { demon: true });
  }
  return {};
}

function professor(ctx: AbilityContext): AbilityOutcome {
  const { state, player, targets } = ctx;
  const target = targets[0];
  if (!target || !abilityWorks(player)) return {};
  addStatus(player, { type: "no-ability", source: "professor", reminderId: "professor-no-ability" });
  if (!target.alive && getCharacter(target.characterId).type === "townsfolk") {
    target.alive = true;
    target.ghostVoteAvailable = false;
    pushEvent(state, "resurrect", `${target.name} was resurrected by the Professor.`, {
      publicKnowledge: true,
      data: { playerId: target.id },
    });
    return info(`${target.name} (a Townsfolk) has been resurrected!`, { resurrected: target.id });
  }
  return info(`${target.name} was not a living-eligible Townsfolk; nothing happened.`);
}

function courtier(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  if (hasStatus(player, "no-ability")) return {};
  const target = targets[0];
  if (target && abilityWorks(player)) {
    addStatus(target, {
      type: "drunk",
      source: "courtier",
      reminderId: "courtier-drunk-3",
      data: { nights: 3 },
    });
  }
  addStatus(player, { type: "no-ability", source: "courtier", reminderId: "courtier-no-ability" });
  return {};
}

// --- Minions ---------------------------------------------------------------

function devilsAdvocate(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  addStatus(targets[0], { type: "protected", source: "devils-advocate", reminderId: "da-survives" });
  return {};
}

function godfatherInfo(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  const outsiders = state.players
    .filter((p) => getCharacter(p.characterId).type === "outsider")
    .map((p) => charName(p.characterId));
  if (!abilityWorks(player)) {
    const fake = [randomCharacterOfType(state.edition, "outsider", rng)].map(charName);
    return info(`Outsiders in play: ${fake.join(", ") || "none"}.`, { fabricated: true });
  }
  return info(`Outsiders in play: ${outsiders.join(", ") || "none"}.`, { outsiders });
}

function godfatherKill(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  // Only fires if an Outsider died today.
  const outsiderDiedToday = state.log.some(
    (e) => e.type === "death" && e.day === state.day && e.data?.outsider === true
  );
  // Best-effort: also allow if executionThisDay was an Outsider.
  if (outsiderDiedToday || state.executionThisDay) {
    resolveNightKill(state, rng, targets[0].id, { cause: "minion", characterId: "godfather" });
  }
  return {};
}

function assassin(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  if (hasStatus(player, "no-ability")) return {};
  const target = targets[0];
  addStatus(player, { type: "no-ability", source: "assassin", reminderId: "assassin-no-ability" });
  if (target && abilityWorks(player)) {
    // "They die, even if for some reason they couldn't" — bypass protection.
    killPlayer(state, rng, target, { cause: "minion", characterId: "assassin" });
  }
  return {};
}

// --- Demons ----------------------------------------------------------------

function simpleDemonKill(characterId: string) {
  return (ctx: AbilityContext): AbilityOutcome => {
    const { state, rng, player, targets } = ctx;
    if (!abilityWorks(player)) return {};
    for (const t of targets) {
      resolveNightKill(state, rng, t.id, { cause: "demon", characterId });
    }
    return {};
  };
}

function pukka(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  // The previously poisoned player dies, then becomes healthy.
  const prev = state.players.find((p) => p.statuses.some((s) => s.source === "pukka" && s.type === "poisoned"));
  if (prev) {
    removeStatusesFromSource(prev, "pukka");
    resolveNightKill(state, rng, prev.id, { cause: "demon", characterId: "pukka" });
  }
  addStatus(targets[0], { type: "poisoned", source: "pukka", reminderId: "pukka-poisoned" });
  return {};
}

function zombuul(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  if (!abilityWorks(player) || !targets[0]) return {};
  // Only kills if no one died during the day (best-effort: no execution today).
  if (state.executionThisDay == null) {
    resolveNightKill(state, rng, targets[0].id, { cause: "demon", characterId: "zombuul" });
  }
  return {};
}

export const BAD_MOON_RISING_ABILITIES: AbilityDef[] = [
  { characterId: "grandmother", firstNight: { resolve: grandmother } },
  { characterId: "sailor", firstNight: { resolve: sailor }, otherNight: { resolve: sailor } },
  { characterId: "chambermaid", firstNight: { resolve: chambermaid }, otherNight: { resolve: chambermaid } },
  { characterId: "exorcist", otherNight: { resolve: exorcist } },
  { characterId: "innkeeper", otherNight: { resolve: innkeeper } },
  { characterId: "professor", otherNight: { resolve: professor } },
  { characterId: "courtier", firstNight: { resolve: courtier }, otherNight: { resolve: courtier } },
  { characterId: "devils-advocate", firstNight: { resolve: devilsAdvocate }, otherNight: { resolve: devilsAdvocate } },
  { characterId: "godfather", firstNight: { resolve: godfatherInfo }, otherNight: { resolve: godfatherKill } },
  { characterId: "assassin", otherNight: { resolve: assassin } },
  { characterId: "zombuul", otherNight: { resolve: zombuul } },
  { characterId: "pukka", firstNight: { resolve: pukka }, otherNight: { resolve: pukka } },
  { characterId: "shabaloth", otherNight: { resolve: simpleDemonKill("shabaloth") } },
  { characterId: "po", otherNight: { resolve: simpleDemonKill("po") } },
];
