import type { GameState, Player } from "../types.js";

/** Find a player by id, or throw. */
export function getPlayer(state: GameState, id: string): Player {
  const p = state.players.find((pl) => pl.id === id);
  if (!p) throw new Error(`Unknown player id: ${id}`);
  return p;
}

/** Find a player by id, or undefined. */
export function findPlayer(state: GameState, id: string): Player | undefined {
  return state.players.find((pl) => pl.id === id);
}

/** All living players, in seating order. */
export function alivePlayers(state: GameState): Player[] {
  return seatingOrder(state).filter((p) => p.alive);
}

/** Players in clockwise seating order. */
export function seatingOrder(state: GameState): Player[] {
  return [...state.players].sort((a, b) => a.seat - b.seat);
}

/** Count of living, non-Traveller players (used for win checks & thresholds). */
export function aliveCount(state: GameState, includeTravellers = true): number {
  return state.players.filter((p) => p.alive && (includeTravellers || !p.isTraveller)).length;
}

/**
 * The two nearest LIVING neighbours of a player (one each side), skipping over
 * dead players. Used by the Empath. Returns up to two distinct players. With
 * only one other living player, that player is returned once.
 */
export function aliveNeighbours(state: GameState, player: Player): Player[] {
  const ring = seatingOrder(state);
  const n = ring.length;
  const idx = ring.findIndex((p) => p.id === player.id);
  if (idx < 0) return [];

  const findSide = (dir: 1 | -1): Player | undefined => {
    for (let step = 1; step < n; step++) {
      const p = ring[(idx + dir * step + n * step) % n];
      if (p.id !== player.id && p.alive) return p;
    }
    return undefined;
  };

  const left = findSide(-1);
  const right = findSide(1);
  const out: Player[] = [];
  if (left) out.push(left);
  if (right && (!left || right.id !== left.id)) out.push(right);
  return out;
}

/**
 * The immediate seat neighbours (ignoring life/death), one each side. Used for
 * the No Dashii's "Townsfolk neighbours" and similar seat-adjacency abilities.
 */
export function seatNeighbours(state: GameState, player: Player): Player[] {
  const ring = seatingOrder(state);
  const n = ring.length;
  const idx = ring.findIndex((p) => p.id === player.id);
  if (idx < 0 || n < 2) return [];
  return [ring[(idx - 1 + n) % n], ring[(idx + 1) % n]];
}

/** True if `a` and `b` are seated next to each other (alive or dead). */
export function areAdjacent(state: GameState, a: Player, b: Player): boolean {
  const ring = seatingOrder(state);
  const n = ring.length;
  const ia = ring.findIndex((p) => p.id === a.id);
  const ib = ring.findIndex((p) => p.id === b.id);
  if (ia < 0 || ib < 0) return false;
  return (ia + 1) % n === ib || (ib + 1) % n === ia;
}

/** Shortest clockwise/anticlockwise seat distance between two players. */
export function seatDistance(state: GameState, a: Player, b: Player): number {
  const ring = seatingOrder(state);
  const n = ring.length;
  const ia = ring.findIndex((p) => p.id === a.id);
  const ib = ring.findIndex((p) => p.id === b.id);
  if (ia < 0 || ib < 0) return -1;
  const d = Math.abs(ia - ib);
  return Math.min(d, n - d);
}
