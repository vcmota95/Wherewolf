import type { GameState, WinResult } from "../types.js";
import { getCharacter } from "../data/characters/index.js";
import { abilityWorks } from "./status.js";
import { aliveCount } from "./util.js";

/**
 * Evaluate global win conditions. Returns a WinResult if the game is over.
 * Direct, character-specific results (Saint executed, Vortox no-execution,
 * Mayor 3-player win, Evil Twin) are set on `state.result` by their resolvers
 * and short-circuit here.
 */
export function checkWin(state: GameState): WinResult | null {
  if (state.result) return state.result;

  // Don't evaluate before the game proper has started.
  if (state.phase === "setup") return null;

  const demonAlive = state.players.some(
    (p) => p.alive && getCharacter(p.characterId).type === "demon"
  );

  if (!demonAlive) {
    // Mastermind: when the Demon is executed, play one more day before good wins.
    if (state.mastermindGraceDay) return null;
    return finish(state, "good", "The Demon is dead. Good wins!");
  }

  // Evil wins when the living, non-Traveller population drops to two.
  if (aliveCount(state, false) <= 2) {
    return finish(state, "evil", "Only two players remain alive. Evil wins!");
  }

  return null;
}

/** Check the Mayor's "3 alive & no execution" win at end of day. */
export function checkMayorWin(state: GameState, executionOccurred: boolean): WinResult | null {
  if (state.result) return state.result;
  if (executionOccurred) return null;
  if (aliveCount(state, false) !== 3) return null;
  const mayor = state.players.find((p) => p.characterId === "mayor" && p.alive && abilityWorks(p));
  if (mayor) {
    return finish(state, "good", "Three players live and no one was executed — the Mayor wins for Good!");
  }
  return null;
}

export function finish(state: GameState, winner: WinResult["winner"], reason: string): WinResult {
  const result: WinResult = { winner, reason };
  state.result = result;
  state.phase = "ended";
  return result;
}
