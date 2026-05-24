/**
 * Wherewolf — a Blood on the Clocktower game engine.
 *
 * Public entry point. The front end only needs the `Game` class plus the data
 * tables (editions, characters, setup counts) for rendering. Everything is pure
 * TypeScript with no DOM/network dependencies, so it runs entirely on one phone
 * in the browser.
 *
 * Quick start:
 *
 *   import { Game } from "wherewolf-engine";
 *
 *   const game = new Game({
 *     edition: "trouble-brewing",
 *     playerNames: ["Ana", "Bru", "Caio", "Duda", "Edu", "Fil", "Gabi"],
 *   });
 *   game.start();                                  // deal roles + first night
 *   for (let t = game.currentNightTurn(); t; t = game.currentNightTurn()) {
 *     const picks = t.step.targetCount > 0 ? [t.validTargets[0].id] : [];
 *     game.resolveNight(picks);                    // show result to t.player
 *   }
 *   game.advanceToDay();                           // announce deaths
 *   // ...nominate / resolveVote / endDay / advanceToNight until game.isOver
 */

// Core engine
export { Game } from "./engine/Game.js";
export type { NightTurn, PlayerReveal } from "./engine/Game.js";
export type { NominationResult, SlayerResult } from "./engine/day.js";

// Types
export type {
  Alignment,
  CharacterDef,
  CharacterType,
  EditionId,
  GameConfig,
  GameEvent,
  GameState,
  NightActionSpec,
  NightStep,
  NightStepResult,
  Nomination,
  Player,
  ReminderTokenDef,
  SetupCounts,
  StatusEffect,
  StatusType,
  StorytellerDecision,
  Vote,
  WinResult,
  Phase,
} from "./types.js";

// Data tables (for rendering character sheets, pickers, almanacs)
export { EDITIONS, EDITION_LIST } from "./data/editions.js";
export type { EditionMeta } from "./data/editions.js";
export {
  ALL_CHARACTERS,
  CHARACTERS_BY_EDITION,
  TROUBLE_BREWING,
  BAD_MOON_RISING,
  SECTS_AND_VIOLETS,
  getCharacter,
  findCharacter,
  charactersOfType,
} from "./data/characters/index.js";
export { SETUP_COUNTS, MIN_PLAYERS, MAX_PLAYERS, countsForPlayers } from "./data/setupCounts.js";

// RNG (exposed for reproducible games / tests)
export { Rng } from "./rng.js";
