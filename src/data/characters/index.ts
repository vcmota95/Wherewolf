import type { CharacterDef, CharacterType, EditionId } from "../../types.js";
import { TROUBLE_BREWING } from "./troubleBrewing.js";
import { BAD_MOON_RISING } from "./badMoonRising.js";
import { SECTS_AND_VIOLETS } from "./sectsAndViolets.js";

/** All characters across every base edition, flattened. */
export const ALL_CHARACTERS: CharacterDef[] = [
  ...TROUBLE_BREWING,
  ...BAD_MOON_RISING,
  ...SECTS_AND_VIOLETS,
];

/** Characters grouped by edition. */
export const CHARACTERS_BY_EDITION: Record<EditionId, CharacterDef[]> = {
  "trouble-brewing": TROUBLE_BREWING,
  "bad-moon-rising": BAD_MOON_RISING,
  "sects-and-violets": SECTS_AND_VIOLETS,
};

/** Fast lookup: characterId -> definition. */
const BY_ID = new Map<string, CharacterDef>();
for (const c of ALL_CHARACTERS) {
  if (BY_ID.has(c.id)) {
    throw new Error(`Duplicate character id: ${c.id}`);
  }
  BY_ID.set(c.id, c);
}

/** Look up a character definition by id. Throws if unknown. */
export function getCharacter(id: string): CharacterDef {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`Unknown character id: ${id}`);
  return c;
}

/** Look up a character definition by id, or undefined. */
export function findCharacter(id: string): CharacterDef | undefined {
  return BY_ID.get(id);
}

/** All characters of a given type within an edition. */
export function charactersOfType(edition: EditionId, type: CharacterType): CharacterDef[] {
  return CHARACTERS_BY_EDITION[edition].filter((c) => c.type === type);
}

export { TROUBLE_BREWING, BAD_MOON_RISING, SECTS_AND_VIOLETS };
