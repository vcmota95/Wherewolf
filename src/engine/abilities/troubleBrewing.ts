import type { Player } from "../../types.js";
import { getCharacter } from "../../data/characters/index.js";
import type { AbilityContext, AbilityDef, AbilityOutcome } from "./types.js";
import {
  abilityWorks,
  addStatus,
  hasStatus,
  isDroisoned,
  registersAsDemon,
  registersAsEvil,
} from "../status.js";
import { aliveCount, aliveNeighbours, seatingOrder } from "../util.js";
import { killPlayer, resolveNightKill } from "../deaths.js";
import { pushDecision, pushEvent } from "../log.js";
import {
  charName,
  infoPair,
  playerNames,
  randomCharacterOfType,
  randomPair,
} from "./helpers.js";

const info = (text: string, data?: Record<string, unknown>): AbilityOutcome => ({ info: text, data });

// ---------------------------------------------------------------------------
// Washerwoman / Librarian / Investigator: "1 of 2 players is a particular X"
// ---------------------------------------------------------------------------

function startKnowing(ctx: AbilityContext, targetType: "townsfolk" | "outsider" | "minion"): AbilityOutcome {
  const { state, rng, player } = ctx;

  // Droisoned: fabricate plausible-but-arbitrary information.
  if (!abilityWorks(player)) {
    if (targetType === "outsider" && rng.chance(0.4)) {
      return info("You learn that there are no Outsiders in play.", { fabricated: true });
    }
    const charId = randomCharacterOfType(state.edition, targetType, rng);
    const pair = randomPair(state, rng, [player.id]);
    return info(`One of ${playerNames(pair)} is the ${charName(charId)}.`, {
      fabricated: true,
      characterId: charId,
      playerIds: pair.map((p) => p.id),
    });
  }

  const candidates = state.players.filter(
    (p) => p.id !== player.id && getCharacter(p.characterId).type === targetType
  );

  if (candidates.length === 0) {
    if (targetType === "outsider") {
      return info("You learn that there are no Outsiders in play.", { count: 0 });
    }
    // Should not happen (a Minion always exists), but degrade gracefully.
    const charId = randomCharacterOfType(state.edition, targetType, rng);
    const pair = randomPair(state, rng, [player.id]);
    return info(`One of ${playerNames(pair)} is the ${charName(charId)}.`, { characterId: charId });
  }

  const real = rng.pick(candidates)!;
  const pair = infoPair(state, rng, real, [player.id]);
  return info(`One of ${playerNames(pair)} is the ${charName(real.characterId)}.`, {
    characterId: real.characterId,
    playerIds: pair.map((p) => p.id),
  });
}

// ---------------------------------------------------------------------------
// Chef: number of adjacent evil pairs
// ---------------------------------------------------------------------------

function chefCount(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    const fake = rng.int(3);
    return info(`You sense ${fake} pair(s) of evil players.`, { fabricated: true, count: fake });
  }
  const ring = seatingOrder(state);
  // Resolve each player's evil-registration once for a consistent count.
  const evil = ring.map((p) => registersAsEvil(state, p, rng));
  let pairs = 0;
  for (let i = 0; i < ring.length; i++) {
    if (evil[i] && evil[(i + 1) % ring.length]) pairs++;
  }
  return info(`You sense ${pairs} pair(s) of evil players sitting together.`, { count: pairs });
}

// ---------------------------------------------------------------------------
// Empath: evil living neighbours
// ---------------------------------------------------------------------------

function empathCount(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  if (!abilityWorks(player)) {
    const fake = rng.int(3);
    return info(`You feel ${fake} of your living neighbours are evil.`, { fabricated: true, count: fake });
  }
  const neigh = aliveNeighbours(state, player);
  const count = neigh.filter((n) => registersAsEvil(state, n, rng)).length;
  return info(`You feel ${count} of your living neighbours are evil.`, { count });
}

// ---------------------------------------------------------------------------
// Fortune Teller: choose 2, is either the Demon?
// ---------------------------------------------------------------------------

function ensureRedHerring(ctx: AbilityContext): void {
  const { state, rng } = ctx;
  if (state.players.some((p) => hasStatus(p, "red-herring"))) return;
  const goodPlayers = state.players.filter((p) => p.alignment === "good");
  const herring = rng.pick(goodPlayers);
  if (herring) {
    addStatus(herring, { type: "red-herring", source: "fortune-teller", reminderId: "ft-red-herring" });
    pushDecision(state, "red-herring", `${herring.name} is the Fortune Teller's Red Herring.`, herring.id);
  }
}

function fortuneTeller(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  ensureRedHerring(ctx);
  if (!abilityWorks(player)) {
    const fake = rng.chance(0.5);
    return info(fake ? "Yes — one of those players registers as the Demon." : "No — neither registers as the Demon.", {
      fabricated: true,
      demon: fake,
    });
  }
  const yes = targets.some((t) => registersAsDemon(state, t, rng));
  return info(
    yes ? "Yes — one of those players registers as the Demon." : "No — neither registers as the Demon.",
    { demon: yes, targetIds: targets.map((t) => t.id) }
  );
}

// ---------------------------------------------------------------------------
// Undertaker: who was executed today
// ---------------------------------------------------------------------------

function undertaker(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player } = ctx;
  const execId = state.executionThisDay;
  if (!execId) return {}; // precondition should prevent this
  const exec = state.players.find((p) => p.id === execId);
  if (!exec) return {};
  if (!abilityWorks(player)) {
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info(`The executed player was the ${charName(fake)}.`, { fabricated: true, characterId: fake });
  }
  return info(`The executed player was the ${charName(exec.characterId)}.`, {
    characterId: exec.characterId,
  });
}

// ---------------------------------------------------------------------------
// Monk: protect a player from the Demon tonight
// ---------------------------------------------------------------------------

function monk(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  if (abilityWorks(player) && targets[0]) {
    addStatus(targets[0], { type: "protected", source: "monk", reminderId: "monk-protected" });
  }
  return {};
}

// ---------------------------------------------------------------------------
// Ravenkeeper: learn a player's character (triggered by dying at night)
// ---------------------------------------------------------------------------

function ravenkeeper(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};
  // The Ravenkeeper is dead, so use droison (not abilityWorks, which needs alive).
  if (isDroisoned(player)) {
    const fake = randomCharacterOfType(state.edition, "townsfolk", rng);
    return info(`${target.name} is the ${charName(fake)}.`, { fabricated: true, characterId: fake });
  }
  return info(`${target.name} is the ${charName(target.characterId)}.`, {
    characterId: target.characterId,
  });
}

// ---------------------------------------------------------------------------
// Butler: choose a Master
// ---------------------------------------------------------------------------

function butler(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  player.statuses = player.statuses.filter((s) => s.source !== "butler");
  if (targets[0]) {
    addStatus(player, {
      type: "master",
      source: "butler",
      reminderId: "butler-master",
      data: { masterId: targets[0].id },
    });
  }
  return {};
}

// ---------------------------------------------------------------------------
// Poisoner: poison a player tonight and tomorrow day
// ---------------------------------------------------------------------------

function poisoner(ctx: AbilityContext): AbilityOutcome {
  const { player, targets } = ctx;
  // Old poison is cleared at dusk; only apply if the Poisoner's ability works.
  if (abilityWorks(player) && targets[0]) {
    addStatus(targets[0], { type: "poisoned", source: "poisoner", reminderId: "poisoner-poisoned" });
  }
  return {};
}

// ---------------------------------------------------------------------------
// Spy: see the Grimoire
// ---------------------------------------------------------------------------

function spy(ctx: AbilityContext): AbilityOutcome {
  const { state } = ctx;
  const grimoire = state.players.map((p) => ({
    seat: p.seat,
    name: p.name,
    characterId: p.characterId,
    character: charName(p.characterId),
    alignment: p.alignment,
    alive: p.alive,
    statuses: p.statuses.map((s) => s.type),
  }));
  return info("You see the Grimoire — every player's true character and status.", { grimoire });
}

// ---------------------------------------------------------------------------
// Imp: kill a player; self-kill passes the Imp to a Minion
// ---------------------------------------------------------------------------

function imp(ctx: AbilityContext): AbilityOutcome {
  const { state, rng, player, targets } = ctx;
  const target = targets[0];
  if (!target) return {};

  // A droisoned Imp's attack does nothing (they don't know).
  if (!abilityWorks(player)) return {};

  if (target.id === player.id) {
    // Self-kill → star pass. Avoid double-triggering the Scarlet Woman.
    killPlayer(state, rng, player, { cause: "demon", characterId: "imp" }, { skipDemonDeath: true });
    starPass(ctx);
  } else {
    resolveNightKill(state, rng, target.id, { cause: "demon", characterId: "imp" });
  }
  return {};
}

function starPass(ctx: AbilityContext): void {
  const { state, rng } = ctx;
  const aliveMinions = state.players.filter(
    (p) => p.alive && getCharacter(p.characterId).type === "minion"
  );
  if (aliveMinions.length === 0) return; // No Minion to inherit; the Imp simply dies.

  // The Scarlet Woman has priority if she is eligible; otherwise any Minion.
  const sw = aliveMinions.find((m) => m.characterId === "scarlet-woman");
  const inheritor: Player =
    sw && aliveCount(state, false) >= 5 ? sw : rng.pick(aliveMinions)!;

  inheritor.characterId = "imp";
  inheritor.believedCharacterId = "imp";
  inheritor.alignment = "evil";
  pushDecision(state, "star-pass", `${inheritor.name} became the new Imp.`, inheritor.id, aliveMinions.map((m) => m.id));
  pushEvent(state, "transform", `The Imp passed to ${inheritor.name}.`, {
    publicKnowledge: false,
    data: { playerId: inheritor.id },
  });
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------

export const TROUBLE_BREWING_ABILITIES: AbilityDef[] = [
  { characterId: "washerwoman", firstNight: { resolve: (c) => startKnowing(c, "townsfolk") } },
  { characterId: "librarian", firstNight: { resolve: (c) => startKnowing(c, "outsider") } },
  { characterId: "investigator", firstNight: { resolve: (c) => startKnowing(c, "minion") } },
  { characterId: "chef", firstNight: { resolve: chefCount } },
  { characterId: "empath", firstNight: { resolve: empathCount }, otherNight: { resolve: empathCount } },
  { characterId: "fortune-teller", firstNight: { resolve: fortuneTeller }, otherNight: { resolve: fortuneTeller } },
  {
    characterId: "undertaker",
    otherNight: {
      precondition: (c) => c.state.executionThisDay != null,
      resolve: undertaker,
    },
  },
  { characterId: "monk", otherNight: { resolve: monk } },
  {
    characterId: "ravenkeeper",
    otherNight: {
      precondition: (c) => !c.player.alive && c.state.pendingDeaths.includes(c.player.id),
      resolve: ravenkeeper,
    },
  },
  { characterId: "butler", firstNight: { resolve: butler }, otherNight: { resolve: butler } },
  { characterId: "poisoner", firstNight: { resolve: poisoner }, otherNight: { resolve: poisoner } },
  { characterId: "spy", firstNight: { resolve: spy }, otherNight: { resolve: spy } },
  { characterId: "imp", otherNight: { resolve: imp } },
];
