import type { CharacterDef, GameConfig, GameState, Player, SetupCounts } from "../types.js";
import { ALIGNMENT_OF_TYPE } from "../types.js";
import { countsForPlayers, MIN_PLAYERS } from "../data/setupCounts.js";
import { CHARACTERS_BY_EDITION, charactersOfType, getCharacter } from "../data/characters/index.js";
import { Rng } from "../rng.js";

/** Maps a list of chosen character ids to seats and builds the initial state. */
export function setupGame(config: GameConfig, rng: Rng): GameState {
  const names = config.playerNames;
  if (names.length < MIN_PLAYERS) {
    throw new Error(`Need at least ${MIN_PLAYERS} players (got ${names.length}).`);
  }

  const assignment = config.fixedAssignment
    ? validateFixedAssignment(config, config.fixedAssignment)
    : drawCharacters(config, rng);

  // Shuffle the chosen characters across the seats (unless fixed).
  const seatChars = config.fixedAssignment ? assignment : rng.shuffle(assignment);

  const players: Player[] = names.map((name, seat) => {
    const characterId = seatChars[seat];
    const def = getCharacter(characterId);
    return buildPlayer(config, name, seat, def, rng);
  });

  const state: GameState = {
    config,
    edition: config.edition,
    phase: "setup",
    day: 0,
    isFirstNight: true,
    players,
    nightQueue: [],
    nightCursor: 0,
    pendingDeaths: [],
    nominations: [],
    onBlockPlayerId: null,
    onBlockVotes: 0,
    executionThisDay: null,
    nominatorsToday: [],
    nomineesToday: [],
    mastermindGraceDay: false,
    log: [],
    decisions: [],
    result: null,
  };

  return state;
}

function buildPlayer(
  config: GameConfig,
  name: string,
  seat: number,
  def: CharacterDef,
  rng: Rng
): Player {
  const player: Player = {
    id: `p${seat}`,
    name,
    seat,
    characterId: def.id,
    believedCharacterId: def.id,
    alignment: ALIGNMENT_OF_TYPE[def.type],
    alive: true,
    ghostVoteAvailable: false,
    statuses: [],
  };

  // The Drunk believes they are a Townsfolk that is NOT actually in play.
  if (def.id === "drunk") {
    const pool = charactersOfType(config.edition, "townsfolk");
    const believed = rng.pick(pool) ?? pool[0];
    player.believedCharacterId = believed.id;
    player.statuses.push({ type: "is-the-drunk", source: "drunk", reminderId: "drunk-is-the-drunk" });
  }

  // The Lunatic believes they are the Demon.
  if (def.id === "lunatic") {
    const demons = charactersOfType(config.edition, "demon");
    const believed = rng.pick(demons) ?? demons[0];
    player.believedCharacterId = believed.id;
    player.statuses.push({ type: "no-ability", source: "lunatic" });
  }

  return player;
}

/**
 * Randomly draw a legal set of characters for the configured edition and player
 * count, applying setup modifiers (Baron, Godfather, Fang Gu, Vigormortis).
 */
export function drawCharacters(config: GameConfig, rng: Rng): string[] {
  const edition = config.edition;
  const counts = countsForPlayers(config.playerNames.length);

  const demonsPool = charactersOfType(edition, "demon");
  const minionsPool = charactersOfType(edition, "minion");
  const outsidersPool = charactersOfType(edition, "outsider");
  const townsfolkPool = charactersOfType(edition, "townsfolk");

  // 1. Pick the Demon and Minions first; they may modify Outsider counts.
  const demon = rng.pick(demonsPool)!;
  const minions = rng.sample(minionsPool, counts.minions);

  // 2. Apply setup modifiers to the Outsider count.
  const modified: SetupCounts = { ...counts };
  for (const m of [demon, ...minions]) {
    applySetupModifier(m, modified, rng);
  }
  clampCounts(modified, outsidersPool.length, townsfolkPool.length);

  // 3. Pick Outsiders and Townsfolk to fill the (possibly modified) counts.
  const outsiders = rng.sample(outsidersPool, modified.outsiders);
  const townsfolk = rng.sample(townsfolkPool, modified.townsfolk);

  return [demon, ...minions, ...outsiders, ...townsfolk].map((c) => c.id);
}

/** Adjust the Outsider/Townsfolk split for setup-modifying characters. */
function applySetupModifier(def: CharacterDef, counts: SetupCounts, rng: Rng): void {
  switch (def.id) {
    case "baron":
      counts.outsiders += 2;
      counts.townsfolk -= 2;
      break;
    case "godfather":
      // [-1 or +1 Outsider] — Storyteller's choice.
      if (rng.chance(0.5)) {
        counts.outsiders += 1;
        counts.townsfolk -= 1;
      } else {
        counts.outsiders -= 1;
        counts.townsfolk += 1;
      }
      break;
    case "fang-gu":
      counts.outsiders += 1;
      counts.townsfolk -= 1;
      break;
    case "vigormortis":
      counts.outsiders -= 1;
      counts.townsfolk += 1;
      break;
    default:
      break;
  }
}

function clampCounts(counts: SetupCounts, maxOutsiders: number, maxTownsfolk: number): void {
  if (counts.outsiders < 0) {
    counts.townsfolk += counts.outsiders;
    counts.outsiders = 0;
  }
  if (counts.outsiders > maxOutsiders) {
    counts.townsfolk += counts.outsiders - maxOutsiders;
    counts.outsiders = maxOutsiders;
  }
  if (counts.townsfolk < 0) counts.townsfolk = 0;
  if (counts.townsfolk > maxTownsfolk) counts.townsfolk = maxTownsfolk;
}

/** Validate an explicit assignment and return it (used by tests / fixed games). */
function validateFixedAssignment(config: GameConfig, assignment: string[]): string[] {
  if (assignment.length !== config.playerNames.length) {
    throw new Error(
      `fixedAssignment length (${assignment.length}) must equal player count (${config.playerNames.length}).`
    );
  }
  const valid = new Set(CHARACTERS_BY_EDITION[config.edition].map((c) => c.id));
  for (const id of assignment) {
    if (!valid.has(id)) {
      throw new Error(`Character "${id}" is not part of edition "${config.edition}".`);
    }
  }
  return assignment;
}
