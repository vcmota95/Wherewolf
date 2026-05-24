import type { GameState, Player } from "../../types.js";
import type { Rng } from "../../rng.js";

/** Everything an ability handler needs to resolve a night action. */
export interface AbilityContext {
  state: GameState;
  rng: Rng;
  /** The acting player. */
  player: Player;
  /** The players the acting player chose (already validated). */
  targets: Player[];
  isFirstNight: boolean;
}

/** What an ability returns to be shown to the acting player. */
export interface AbilityOutcome {
  /** Plain-text information to display to the acting player. */
  info?: string;
  /** Structured payload for richer UIs. */
  data?: Record<string, unknown>;
}

export interface AbilityHandler {
  /**
   * Dynamic gate evaluated at the moment the night step is reached. If it
   * returns false the character is NOT woken and the step is skipped silently
   * (e.g. Undertaker with no execution, Ravenkeeper that didn't die tonight).
   * Defaults to true.
   */
  precondition?: (ctx: Omit<AbilityContext, "targets">) => boolean;
  /** Resolve the action: mutate state and/or return info for the acting player. */
  resolve: (ctx: AbilityContext) => AbilityOutcome;
}

export interface AbilityDef {
  characterId: string;
  firstNight?: AbilityHandler;
  otherNight?: AbilityHandler;
}
