import type {
  EditionId,
  GameConfig,
  GameState,
  Nomination,
  NightStep,
  NightStepResult,
  Player,
  WinResult,
} from "../types.js";
import { getCharacter } from "../data/characters/index.js";
import { Rng } from "../rng.js";
import { setupGame } from "./setup.js";
import { beginNight, currentStep, isNightComplete, resolveStep } from "./night.js";
import { beginDay, endDay, nominate, resolveNomination, useSlayer } from "./day.js";
import type { NominationResult, SlayerResult } from "./day.js";
import { checkWin } from "./winConditions.js";
import { getPlayer } from "./util.js";

/** The acting player + prompt for the current night step (for the UI). */
export interface NightTurn {
  step: NightStep;
  /** Acting player, if not a meta step. */
  player?: { id: string; name: string; character: string };
  /** Exactly how many targets to collect (clamped to the legal targets available). */
  targetsRequired: number;
  /** The legal targets to choose from. */
  validTargets: { id: string; name: string; alive: boolean }[];
}

/** What a single player privately sees on their setup reveal. */
export interface PlayerReveal {
  playerId: string;
  name: string;
  /** The character the player believes they are (true role, except Drunk/Lunatic). */
  character: string;
  characterId: string;
  ability: string;
  /** Alignment the player believes — good for the Drunk, evil for the Lunatic. */
  team: "good" | "evil";
  /** Whether this player is actually that character (false for Drunk/Lunatic). */
  isTrue: boolean;
}

/**
 * The single public entry point for a Blood on the Clocktower game. A front end
 * constructs one `Game`, then walks it through setup → nights → days until a
 * team wins. The Game owns all hidden state and acts as the Storyteller.
 *
 *   const game = new Game({ edition: "trouble-brewing", playerNames: [...] });
 *   game.start();                       // deal roles + run the first night
 *   const turn = game.currentNightTurn();
 *   game.resolveNight([targetId]);      // ...repeat until night complete
 *   game.advanceToDay();                // announce deaths
 *   game.nominate(a, b); game.resolveVote(nomId, [voters]); game.endDay();
 *   game.advanceToNight();              // ...loop
 */
export class Game {
  readonly state: GameState;
  private rng: Rng;

  constructor(config: GameConfig) {
    this.rng = new Rng(config.seed);
    this.state = setupGame(config, this.rng);
  }

  /** Resume a game from a previously serialised state (uses a fresh RNG). */
  static fromState(state: GameState, seed?: number): Game {
    const g = Object.create(Game.prototype) as Game;
    const writable = g as unknown as { state: GameState; rng: Rng };
    writable.state = state;
    writable.rng = new Rng(seed ?? state.config.seed);
    return g;
  }

  // ---- Static data helpers ------------------------------------------------

  get edition(): EditionId {
    return this.state.edition;
  }

  get phase() {
    return this.state.phase;
  }

  get day() {
    return this.state.day;
  }

  get result(): WinResult | null {
    return this.state.result;
  }

  get isOver(): boolean {
    return this.state.phase === "ended";
  }

  // ---- Setup / reveals ----------------------------------------------------

  /** Every player's private role reveal (to be shown one at a time on the phone). */
  reveals(): PlayerReveal[] {
    return this.state.players.map((p) => this.revealFor(p.id));
  }

  revealFor(playerId: string): PlayerReveal {
    const p = getPlayer(this.state, playerId);
    const believed = getCharacter(p.believedCharacterId);
    const believedTeam = believed.type === "minion" || believed.type === "demon" ? "evil" : "good";
    return {
      playerId: p.id,
      name: p.name,
      character: believed.name,
      characterId: believed.id,
      ability: believed.ability,
      team: believed.id === "lunatic" ? "evil" : believedTeam,
      isTrue: p.characterId === p.believedCharacterId,
    };
  }

  // ---- Phase transitions --------------------------------------------------

  /** Deal roles (already done in the constructor) and begin the first night. */
  start(): void {
    if (this.state.phase !== "setup") throw new Error("The game has already started.");
    this.state.isFirstNight = true;
    beginNight(this.state, this.rng);
  }

  /** Dawn: end the night, announce deaths, and open the day. Returns any win. */
  advanceToDay(): WinResult | null {
    if (this.state.phase !== "night") throw new Error("It is not currently night.");
    if (!isNightComplete(this.state)) {
      throw new Error("The night still has unresolved steps. Resolve them before dawn.");
    }
    const win = beginDay(this.state, this.rng);
    this.state.isFirstNight = false;
    return win;
  }

  /** Dusk: begin the next night. */
  advanceToNight(): void {
    if (this.state.phase !== "day") throw new Error("It is not currently day.");
    if (this.state.result) throw new Error("The game is over.");
    beginNight(this.state, this.rng);
  }

  // ---- Night --------------------------------------------------------------

  /** The current night step the UI should present, or null when the night is done. */
  currentNightTurn(): NightTurn | null {
    const step = currentStep(this.state);
    if (!step) return null;
    const validTargets = step.validTargets.map((id) => {
      const p = getPlayer(this.state, id);
      return { id: p.id, name: p.name, alive: p.alive };
    });
    let player: NightTurn["player"];
    if (step.playerId) {
      const p = getPlayer(this.state, step.playerId);
      player = { id: p.id, name: p.name, character: getCharacter(p.characterId).name };
    }
    const targetsRequired = Math.min(step.targetCount, validTargets.length);
    return { step, player, targetsRequired, validTargets };
  }

  /** Resolve the current night step with chosen target ids; returns the result. */
  resolveNight(targetIds: string[] = []): NightStepResult {
    const res = resolveStep(this.state, this.rng, targetIds);
    return res;
  }

  isNightComplete(): boolean {
    return isNightComplete(this.state);
  }

  // ---- Day ----------------------------------------------------------------

  nominate(nominatorId: string, nomineeId: string): NominationResult {
    return nominate(this.state, this.rng, nominatorId, nomineeId);
  }

  resolveVote(nominationId: string, votersInFavour: string[]): Nomination {
    return resolveNomination(this.state, this.rng, nominationId, votersInFavour);
  }

  useSlayer(slayerId: string, targetId: string): SlayerResult {
    return useSlayer(this.state, this.rng, slayerId, targetId);
  }

  endDay(): WinResult | null {
    return endDay(this.state, this.rng);
  }

  // ---- Views --------------------------------------------------------------

  /** Public "Town Square": what every player can see at all times. */
  publicState() {
    return {
      edition: this.state.edition,
      phase: this.state.phase,
      day: this.state.day,
      result: this.state.result,
      players: this.state.players.map((p) => ({
        id: p.id,
        name: p.name,
        seat: p.seat,
        alive: p.alive,
        ghostVoteAvailable: p.ghostVoteAvailable,
      })),
      onBlockPlayerId: this.state.onBlockPlayerId,
      publicLog: this.state.log.filter((e) => e.publicKnowledge),
    };
  }

  /** The full hidden Grimoire (every true character + status). For the Spy / debugging. */
  grimoire() {
    return this.state.players.map((p: Player) => ({
      id: p.id,
      name: p.name,
      seat: p.seat,
      character: getCharacter(p.characterId).name,
      characterId: p.characterId,
      believedCharacter: getCharacter(p.believedCharacterId).name,
      alignment: p.alignment,
      alive: p.alive,
      statuses: p.statuses.map((s) => ({ type: s.type, source: s.source })),
    }));
  }

  /** Re-check win conditions (e.g. after a manual change). */
  checkWin(): WinResult | null {
    return checkWin(this.state);
  }

  /** Serialise the full game state (JSON-safe) for saving / resuming. */
  serialize(): GameState {
    return JSON.parse(JSON.stringify(this.state)) as GameState;
  }
}
