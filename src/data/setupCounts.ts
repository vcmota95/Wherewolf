import type { SetupCounts } from "../types.js";

/**
 * Official character-count distribution by player total (5–15), identical
 * across all three base editions. Verified against the Trouble Brewing almanac
 * (e.g. 15 players => 9 Townsfolk / 2 Outsiders / 3 Minions / 1 Demon).
 *
 * Travellers are added ON TOP of these counts and do not change them.
 */
export const SETUP_COUNTS: Record<number, SetupCounts> = {
  5: { townsfolk: 3, outsiders: 0, minions: 1, demons: 1 },
  6: { townsfolk: 3, outsiders: 1, minions: 1, demons: 1 },
  7: { townsfolk: 5, outsiders: 0, minions: 1, demons: 1 },
  8: { townsfolk: 5, outsiders: 1, minions: 1, demons: 1 },
  9: { townsfolk: 5, outsiders: 2, minions: 1, demons: 1 },
  10: { townsfolk: 7, outsiders: 0, minions: 2, demons: 1 },
  11: { townsfolk: 7, outsiders: 1, minions: 2, demons: 1 },
  12: { townsfolk: 7, outsiders: 2, minions: 2, demons: 1 },
  13: { townsfolk: 9, outsiders: 0, minions: 3, demons: 1 },
  14: { townsfolk: 9, outsiders: 1, minions: 3, demons: 1 },
  15: { townsfolk: 9, outsiders: 2, minions: 3, demons: 1 },
};

export const MIN_PLAYERS = 5;
export const MAX_PLAYERS = 15;

/**
 * Look up the base counts for a player total. Player totals above 15 reuse the
 * 15-player ratios with extra Townsfolk (this mirrors how large tables are run
 * with Travellers, and keeps the engine robust to big groups).
 */
export function countsForPlayers(n: number): SetupCounts {
  if (SETUP_COUNTS[n]) return { ...SETUP_COUNTS[n] };
  if (n < MIN_PLAYERS) {
    throw new Error(`Blood on the Clocktower needs at least ${MIN_PLAYERS} players (got ${n}).`);
  }
  // n > 15: extend by following the canonical pattern.
  const base = SETUP_COUNTS[15];
  const extra = n - 15;
  return {
    townsfolk: base.townsfolk + extra,
    outsiders: base.outsiders,
    minions: base.minions,
    demons: base.demons,
  };
}
