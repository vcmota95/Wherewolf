import type { GameState, NightActionSpec, NightStep, NightStepResult, Player } from "../types.js";
import { charactersOfType, getCharacter } from "../data/characters/index.js";
import { Rng } from "../rng.js";
import { getAbility } from "./abilities/registry.js";
import type { AbilityContext } from "./abilities/types.js";
import { getPlayer } from "./util.js";
import { pushEvent } from "./log.js";

const MINION_INFO_ORDER = 5;
const DEMON_INFO_ORDER = 6;

/**
 * The character a player ACTS as at night. Everyone acts as their true
 * character, except the Drunk, who is woken as the Townsfolk they believe they
 * are (and is then fed false information). The Lunatic acts via their own
 * "lunatic" definition, which models their fake-Demon wake.
 */
function actingCharacterId(player: Player): string {
  return player.characterId === "drunk" ? player.believedCharacterId : player.characterId;
}

function actionSpec(player: Player, firstNight: boolean): NightActionSpec | undefined {
  const def = getCharacter(actingCharacterId(player));
  return firstNight ? def.firstNightAction : def.otherNightAction;
}

function nightOrder(player: Player, firstNight: boolean): number {
  const def = getCharacter(actingCharacterId(player));
  return firstNight ? def.firstNightOrder : def.otherNightOrder;
}

// ---------------------------------------------------------------------------
// Building the night queue
// ---------------------------------------------------------------------------

interface QueueEntry {
  order: number;
  step: NightStep;
}

function buildNightQueue(state: GameState): NightStep[] {
  const firstNight = state.isFirstNight;
  const entries: QueueEntry[] = [];

  // Meta steps (first night only, 7+ players).
  if (firstNight && state.players.length >= 7) {
    entries.push({
      order: MINION_INFO_ORDER,
      step: metaStep("minion-info", "Wake the Minions: they learn who each other are and who the Demon is."),
    });
    entries.push({
      order: DEMON_INFO_ORDER,
      step: metaStep("demon-info", "Wake the Demon: show the Minions, then 3 good characters NOT in play (bluffs)."),
    });
  }

  // Character steps.
  for (const player of state.players) {
    const order = nightOrder(player, firstNight);
    if (order <= 0) continue;
    const spec = actionSpec(player, firstNight);
    if (!spec || spec.kind === "none") continue;
    const actId = actingCharacterId(player);
    const def = getCharacter(actId);
    entries.push({
      order,
      step: {
        id: `${player.id}:${actId}`,
        order,
        characterId: actId,
        playerId: player.id,
        playerName: player.name,
        kind: spec.kind,
        prompt: spec.prompt ?? def.ability,
        targetCount: spec.kind === "choose-two" ? 2 : spec.kind === "choose-one" ? 1 : 0,
        validTargets: [],
        resolved: false,
      },
    });
  }

  entries.sort((a, b) => a.order - b.order);
  return entries.map((e) => e.step);
}

function metaStep(id: string, prompt: string): NightStep {
  return {
    id,
    order: id === "minion-info" ? MINION_INFO_ORDER : DEMON_INFO_ORDER,
    characterId: id,
    kind: "meta",
    prompt,
    targetCount: 0,
    validTargets: [],
    resolved: false,
  };
}

// ---------------------------------------------------------------------------
// Night lifecycle
// ---------------------------------------------------------------------------

/** Transition into a night, performing dusk cleanup and building the queue. */
export function beginNight(state: GameState, rng: Rng): void {
  if (!state.isFirstNight) duskCleanup(state);
  state.phase = "night";
  state.pendingDeaths = [];
  state.nightQueue = buildNightQueue(state);
  state.nightCursor = -1;
  advanceToNextActive(state, rng);
}

/** The step currently awaiting resolution, or null if the night is complete. */
export function currentStep(state: GameState): NightStep | null {
  if (state.nightCursor < 0 || state.nightCursor >= state.nightQueue.length) return null;
  return state.nightQueue[state.nightCursor];
}

export function isNightComplete(state: GameState): boolean {
  return state.nightCursor >= state.nightQueue.length;
}

/**
 * Move the cursor to the next step whose precondition holds, auto-skipping
 * inactive steps (e.g. an Undertaker with no execution to report). Populates
 * the step's `validTargets` from the live game state.
 */
function advanceToNextActive(state: GameState, rng: Rng): void {
  state.nightCursor++;
  while (state.nightCursor < state.nightQueue.length) {
    const step = state.nightQueue[state.nightCursor];
    if (stepIsActive(state, rng, step)) {
      step.validTargets = computeValidTargets(state, step);
      return;
    }
    step.resolved = true; // skipped
    state.nightCursor++;
  }
}

function stepIsActive(state: GameState, rng: Rng, step: NightStep): boolean {
  if (step.kind === "meta") {
    // Only present minion/demon info when the relevant evil characters exist.
    if (step.characterId === "minion-info") {
      return state.players.some((p) => getCharacter(p.characterId).type === "minion");
    }
    return state.players.some((p) => getCharacter(p.characterId).type === "demon");
  }
  const player = getPlayer(state, step.playerId!);
  const ability = getAbility(step.characterId);
  const handler = state.isFirstNight ? ability?.firstNight : ability?.otherNight;
  if (handler?.precondition) {
    return handler.precondition({ state, rng, player, isFirstNight: state.isFirstNight });
  }
  return true;
}

function computeValidTargets(state: GameState, step: NightStep): string[] {
  if (step.kind === "meta" || !step.playerId) return [];
  const player = getPlayer(state, step.playerId);
  const spec = actionSpec(player, state.isFirstNight);
  if (!spec) return [];
  return state.players
    .filter((p) => {
      if (!spec.allowSelf && p.id === player.id) return false;
      if (!spec.allowDead && !p.alive) return false;
      return true;
    })
    .map((p) => p.id);
}

/**
 * Resolve the current step with the chosen targets (ids). Returns the result to
 * show the acting player, then advances to the next active step.
 */
export function resolveStep(state: GameState, rng: Rng, targetIds: string[] = []): NightStepResult {
  const step = currentStep(state);
  if (!step) throw new Error("No night step is currently awaiting resolution.");

  // When fewer legal targets exist than the ability wants (rare end-game
  // situations), the acting player simply chooses as many as they can.
  const expected = Math.min(step.targetCount, step.validTargets.length);
  if (targetIds.length !== expected) {
    throw new Error(`Step "${step.id}" expects ${expected} target(s), got ${targetIds.length}.`);
  }
  if (new Set(targetIds).size !== targetIds.length) {
    throw new Error(`Step "${step.id}" was given duplicate targets.`);
  }
  for (const id of targetIds) {
    if (!step.validTargets.includes(id)) {
      throw new Error(`Player "${id}" is not a valid target for step "${step.id}".`);
    }
  }

  let result: NightStepResult;
  if (step.kind === "meta") {
    result = resolveMetaStep(state, rng, step);
  } else {
    result = resolveCharacterStep(state, rng, step, targetIds);
  }

  step.resolved = true;
  advanceToNextActive(state, rng);
  return result;
}

function resolveCharacterStep(
  state: GameState,
  rng: Rng,
  step: NightStep,
  targetIds: string[]
): NightStepResult {
  const player = getPlayer(state, step.playerId!);
  const targets = targetIds.map((id) => getPlayer(state, id));
  const ctx: AbilityContext = { state, rng, player, targets, isFirstNight: state.isFirstNight };

  const ability = getAbility(step.characterId);
  const handler = state.isFirstNight ? ability?.firstNight : ability?.otherNight;

  if (handler) {
    const outcome = handler.resolve(ctx);
    if (outcome.info) {
      pushEvent(state, "night-info", `${player.name}: ${outcome.info}`, {
        publicKnowledge: false,
        data: { playerId: player.id, ...outcome.data },
      });
    }
    return { step, forPlayerId: player.id, info: outcome.info, data: outcome.data };
  }

  // Generic fallback (Bad Moon Rising / Sects & Violets discretionary roles):
  // surface the ability text so the table can resolve it manually.
  const def = getCharacter(step.characterId);
  return {
    step,
    forPlayerId: player.id,
    info: def.ability,
    data: { generic: true, targetIds, ability: def.ability },
  };
}

function resolveMetaStep(state: GameState, rng: Rng, step: NightStep): NightStepResult {
  const minions = state.players.filter((p) => getCharacter(p.characterId).type === "minion");
  const demon = state.players.find((p) => getCharacter(p.characterId).type === "demon");

  if (step.characterId === "minion-info") {
    return {
      step,
      info: `Minions: ${minions.map((m) => m.name).join(", ") || "none"}. The Demon is ${demon?.name ?? "unknown"}.`,
      data: { minionIds: minions.map((m) => m.id), demonId: demon?.id },
    };
  }

  // demon-info: show minions and 3 not-in-play good characters as bluffs.
  const inPlay = new Set(state.players.map((p) => p.characterId));
  const goodPool = [
    ...charactersOfType(state.edition, "townsfolk"),
    ...charactersOfType(state.edition, "outsider"),
  ].filter((c) => !inPlay.has(c.id));
  const bluffs = rng.sample(goodPool, 3);
  return {
    step,
    forPlayerId: demon?.id,
    info: `Your Minions: ${minions.map((m) => m.name).join(", ") || "none"}. Bluffs (not in play): ${bluffs
      .map((b) => b.name)
      .join(", ")}.`,
    data: { minionIds: minions.map((m) => m.id), bluffs: bluffs.map((b) => b.id) },
  };
}

// ---------------------------------------------------------------------------
// Dusk cleanup: expire statuses that only last until the next dusk.
// ---------------------------------------------------------------------------

const DRUNK_UNTIL_DUSK = new Set(["sailor", "innkeeper", "goon", "minstrel"]);
const POISON_REAPPLIES = new Set(["poisoner", "no-dashii"]);

export function duskCleanup(state: GameState): void {
  for (const p of state.players) {
    const kept = [];
    for (const s of p.statuses) {
      if (s.type === "protected") continue; // protection lasts one night
      if (s.type === "poisoned" && POISON_REAPPLIES.has(s.source)) continue;
      if (s.type === "drunk" && DRUNK_UNTIL_DUSK.has(s.source)) continue;
      if (s.type === "master" && s.source === "butler") continue;
      if (s.source === "witch") continue; // curse re-chosen nightly
      if (s.source === "exorcist") continue; // demon suppression was one night

      // Courtier drunkenness counts down over 3 nights.
      if (s.type === "drunk" && s.source === "courtier") {
        const nights = ((s.data?.nights as number) ?? 1) - 1;
        if (nights <= 0) continue;
        s.data = { ...s.data, nights };
        s.reminderId = `courtier-drunk-${Math.min(3, nights)}`;
      }
      kept.push(s);
    }
    p.statuses = kept;
  }
}
