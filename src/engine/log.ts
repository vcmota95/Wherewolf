import type { GameEvent, GameState, StorytellerDecision } from "../types.js";

let decisionCounter = 0;

export function pushEvent(
  state: GameState,
  type: string,
  message: string,
  opts: { publicKnowledge?: boolean; data?: Record<string, unknown> } = {}
): void {
  const event: GameEvent = {
    day: state.day,
    phase: state.phase,
    type,
    message,
    publicKnowledge: opts.publicKnowledge ?? true,
    data: opts.data,
  };
  state.log.push(event);
}

export function pushDecision(
  state: GameState,
  kind: string,
  description: string,
  chosen: unknown,
  options?: unknown[]
): StorytellerDecision {
  const decision: StorytellerDecision = {
    id: `d${decisionCounter++}`,
    kind,
    description,
    chosen,
    options,
  };
  state.decisions.push(decision);
  return decision;
}
