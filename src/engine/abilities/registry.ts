import type { AbilityDef } from "./types.js";
import { TROUBLE_BREWING_ABILITIES } from "./troubleBrewing.js";
import { BAD_MOON_RISING_ABILITIES } from "./badMoonRising.js";
import { SECTS_AND_VIOLETS_ABILITIES } from "./sectsAndViolets.js";

const ALL_ABILITIES: AbilityDef[] = [
  ...TROUBLE_BREWING_ABILITIES,
  ...BAD_MOON_RISING_ABILITIES,
  ...SECTS_AND_VIOLETS_ABILITIES,
];

const BY_ID = new Map<string, AbilityDef>();
for (const a of ALL_ABILITIES) {
  if (BY_ID.has(a.characterId)) {
    throw new Error(`Duplicate ability handler for ${a.characterId}`);
  }
  BY_ID.set(a.characterId, a);
}

/** Get the implemented ability handlers for a character, if any. */
export function getAbility(characterId: string): AbilityDef | undefined {
  return BY_ID.get(characterId);
}

/** Whether a character has an automated handler for the given night. */
export function hasAutomatedAbility(characterId: string, firstNight: boolean): boolean {
  const a = BY_ID.get(characterId);
  if (!a) return false;
  return firstNight ? !!a.firstNight : !!a.otherNight;
}
