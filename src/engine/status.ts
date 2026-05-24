import type { GameState, Player, StatusEffect, StatusType, Alignment, CharacterType } from "../types.js";
import { getCharacter } from "../data/characters/index.js";
import type { Rng } from "../rng.js";

// ---------------------------------------------------------------------------
// Status add / remove / query
// ---------------------------------------------------------------------------

export function addStatus(player: Player, status: StatusEffect): void {
  player.statuses.push(status);
}

export function removeStatusesOfType(player: Player, type: StatusType): void {
  player.statuses = player.statuses.filter((s) => s.type !== type);
}

export function removeStatusesFromSource(player: Player, source: string): void {
  player.statuses = player.statuses.filter((s) => s.source !== source);
}

export function hasStatus(player: Player, type: StatusType): boolean {
  return player.statuses.some((s) => s.type === type);
}

export function getStatus(player: Player, type: StatusType): StatusEffect | undefined {
  return player.statuses.find((s) => s.type === type);
}

/** Remove every status of a given type across the whole table (e.g. nightly poison reset). */
export function clearStatusEverywhere(state: GameState, type: StatusType): void {
  for (const p of state.players) removeStatusesOfType(p, type);
}

// ---------------------------------------------------------------------------
// "Droison": the umbrella term for drunk OR poisoned. A droisoned player's
// ability silently does nothing, and any information they receive may be false.
// ---------------------------------------------------------------------------

export function isPoisoned(player: Player): boolean {
  return hasStatus(player, "poisoned");
}

export function isDrunk(player: Player): boolean {
  return hasStatus(player, "drunk") || hasStatus(player, "is-the-drunk");
}

export function isDroisoned(player: Player): boolean {
  return isPoisoned(player) || isDrunk(player) || hasStatus(player, "no-ability");
}

/**
 * Whether a player's character ability is currently functioning. An ability
 * works only if the player is alive, not droisoned, and not otherwise disabled.
 * (Death-triggered abilities like the Ravenkeeper are handled separately at the
 * moment of death.)
 */
export function abilityWorks(player: Player): boolean {
  return player.alive && !isDroisoned(player);
}

// ---------------------------------------------------------------------------
// Registration: the heart of Trouble Brewing's ambiguity. The Recluse may
// register as evil (and as a Minion/Demon); the Spy may register as good (and
// as a Townsfolk/Outsider). Everyone else registers as their true self.
//
// The Storyteller decides each time a registration is queried. The engine makes
// this decision via the seeded RNG and records it so a UI can show/override it.
// ---------------------------------------------------------------------------

export interface RegistrationResult {
  alignment: Alignment;
  type: CharacterType;
  /** Whether the result differs from the player's true alignment/type. */
  misregistered: boolean;
}

/**
 * Resolve how `player` registers for a detection ability.
 * @param wantEvil  Bias toward the "interesting" answer when the ST has freedom.
 *                  For most checks we let the RNG decide ~50/50 to preserve fun.
 */
export function resolveRegistration(
  state: GameState,
  player: Player,
  rng: Rng,
  opts: { biasEvil?: boolean } = {}
): RegistrationResult {
  const def = getCharacter(player.characterId);
  const trueType = def.type;
  const trueAlignment = player.alignment;

  // Recluse: may register as evil & as Minion or Demon.
  if (player.characterId === "recluse") {
    const beEvil = opts.biasEvil ?? rng.chance(0.5);
    if (beEvil) {
      const t: CharacterType = rng.chance(0.5) ? "minion" : "demon";
      return { alignment: "evil", type: t, misregistered: true };
    }
    return { alignment: "good", type: "outsider", misregistered: false };
  }

  // Spy: may register as good & as Townsfolk or Outsider.
  if (player.characterId === "spy") {
    const beGood = opts.biasEvil === undefined ? rng.chance(0.5) : !opts.biasEvil;
    if (beGood) {
      const t: CharacterType = rng.chance(0.5) ? "townsfolk" : "outsider";
      return { alignment: "good", type: t, misregistered: true };
    }
    return { alignment: "evil", type: "minion", misregistered: false };
  }

  return { alignment: trueAlignment, type: trueType, misregistered: false };
}

/** Does this player register as a Demon (for the Fortune Teller)? */
export function registersAsDemon(state: GameState, player: Player, rng: Rng): boolean {
  // The Red Herring always registers as the Demon.
  if (hasStatus(player, "red-herring")) return true;
  const def = getCharacter(player.characterId);
  if (def.type === "demon") return true;
  // Recluse may register as the Demon.
  if (player.characterId === "recluse") {
    return resolveRegistration(state, player, rng, { biasEvil: true }).type === "demon";
  }
  return false;
}

/** Does this player register as evil (for the Empath, Chef, etc.)? */
export function registersAsEvil(state: GameState, player: Player, rng: Rng): boolean {
  return resolveRegistration(state, player, rng).alignment === "evil";
}
