import type { EditionId } from "../types.js";

export interface EditionMeta {
  id: EditionId;
  name: string;
  /** Difficulty / intended audience. */
  difficulty: "beginner" | "intermediate" | "advanced";
  /** One-line theme summary. */
  blurb: string;
  /** Whether the engine fully automates this edition's abilities. */
  fullyAutomated: boolean;
}

export const EDITIONS: Record<EditionId, EditionMeta> = {
  "trouble-brewing": {
    id: "trouble-brewing",
    name: "Trouble Brewing",
    difficulty: "beginner",
    blurb: "The classic introduction: poison, drunkenness and short-range information. Best for new players.",
    fullyAutomated: true,
  },
  "bad-moon-rising": {
    id: "bad-moon-rising",
    name: "Bad Moon Rising",
    difficulty: "intermediate",
    blurb: "The death edition: Minions kill too, protection matters, and survival is everything.",
    fullyAutomated: false,
  },
  "sects-and-violets": {
    id: "sects-and-violets",
    name: "Sects & Violets",
    difficulty: "advanced",
    blurb: "Madness and misinformation: rich nightly info countered by mass illusions and false data.",
    fullyAutomated: false,
  },
};

export const EDITION_LIST: EditionMeta[] = Object.values(EDITIONS);
