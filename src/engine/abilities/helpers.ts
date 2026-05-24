import type { CharacterType, EditionId, GameState, Player } from "../../types.js";
import { charactersOfType, getCharacter } from "../../data/characters/index.js";
import type { Rng } from "../../rng.js";

/** All players other than the given one. */
export function otherPlayers(state: GameState, player: Player): Player[] {
  return state.players.filter((p) => p.id !== player.id);
}

/** A random character id of a given type in the edition (for false info). */
export function randomCharacterOfType(edition: EditionId, type: CharacterType, rng: Rng): string {
  const pool = charactersOfType(edition, type);
  return (rng.pick(pool) ?? pool[0]).id;
}

/** Human label for a character id. */
export function charName(id: string): string {
  return getCharacter(id).name;
}

/**
 * Build a "1 of these 2 players is the <Character>" info pair: the real player
 * plus one random decoy, returned in random order.
 */
export function infoPair(
  state: GameState,
  rng: Rng,
  realPlayer: Player,
  excludeIds: string[]
): Player[] {
  const decoys = state.players.filter(
    (p) => p.id !== realPlayer.id && !excludeIds.includes(p.id)
  );
  const decoy = rng.pick(decoys);
  const pair = decoy ? [realPlayer, decoy] : [realPlayer];
  return rng.shuffle(pair);
}

/** A pair of two random distinct players excluding the given ids (for false info). */
export function randomPair(state: GameState, rng: Rng, excludeIds: string[]): Player[] {
  const candidates = state.players.filter((p) => !excludeIds.includes(p.id));
  return rng.sample(candidates, Math.min(2, candidates.length));
}

/** Format a list of players as "Alice or Bob". */
export function playerNames(players: Player[]): string {
  return players.map((p) => p.name).join(" or ");
}
