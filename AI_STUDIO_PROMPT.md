# Google AI Studio — front-end build prompt

Copy everything in the box below into Google AI Studio's app builder, and
**attach these files** from this repo:

- `bundle/wherewolf-engine.js`  ← the game engine (drop-in, no build step)
- `bundle/wherewolf-engine.d.ts` ← its TypeScript types
- `data-export/botc-data.json`  ← all 72 character cards (for rendering)
- `README.md`                   ← full API + flow reference

> The most important instruction is the first one: **use the engine, do not
> re-implement the rules.** If Gemini rewrites the game logic it will be buggy.
> Everything below is written to prevent that.

---

```
Build a mobile-first web app called "Wherewolf" — a single-phone, pass-and-play
companion for the social-deduction game Blood on the Clocktower. One phone is
shared by the whole group (5–15 players) and physically passed around the
circle. The app is the Storyteller: it deals secret roles, runs the night and
day phases, and announces the winner.

CRITICAL CONSTRAINT — USE THE PROVIDED ENGINE, DO NOT REWRITE GAME RULES.
All game logic already exists in the attached file `wherewolf-engine.js`
(types in `wherewolf-engine.d.ts`). You MUST import and drive it; never
re-implement roles, night order, voting, or win conditions yourself. Treat the
engine as the single source of truth.

  import { Game, EDITION_LIST, CHARACTERS_BY_EDITION } from "./wherewolf-engine";

TECH: React + TypeScript, mobile-first (portrait), large tap targets, works
offline in the browser. No backend, no network calls. Use the attached
`botc-data.json` (or the engine's CHARACTERS_BY_EDITION export) to render
character names + ability text. Keep all state in one Game instance held in
React state; never duplicate game state.

THE GAME LOOP — drive it through exactly these engine calls:

1) SETUP SCREEN
   - Pick an edition from EDITION_LIST (Trouble Brewing / Bad Moon Rising /
     Sects & Violets). Show each edition's name + blurb + difficulty.
   - Add 5–15 player names (reorderable = seating order, clockwise).
   - "Deal roles" -> const game = new Game({ edition, playerNames }).

2) ROLE REVEAL (pass the phone)
   - For each reveal in game.reveals(): show a "Pass the phone to {name}" gate,
     then a HOLD-TO-REVEAL button. On reveal show their card: character name,
     team (good/evil), and ability text. "I've memorised it" -> next player.
   - IMPORTANT privacy: only one card visible at a time; never show the list.
   - After the last player, call game.start() and go to NIGHT.

3) NIGHT (pass the phone, one acting player at a time)
   - Loop: const turn = game.currentNightTurn();  // null => night over
   - If turn.player is set, show "Pass the phone to {turn.player.name}".
     If it's a meta step (no turn.player), show turn.step.prompt to the group
     (e.g. "Wake the Minions" / "Wake the Demon") — these are evil-team info
     steps that only happen on the first night with 7+ players.
   - Show turn.step.prompt. If turn.targetsRequired > 0, let that player tap
     exactly turn.targetsRequired choices from turn.validTargets (show name +
     alive/dead). Otherwise no selection is needed.
   - const result = game.resolveNight(pickedIds);  // pickedIds: string[]
     Show result.info privately to turn.player if present (e.g. "You sense 1
     evil pair", "Yes — one is the Demon"). Then "Done" -> next turn.
   - When currentNightTurn() returns null: const win = game.advanceToDay().

4) DAWN / DAY
   - On dawn, read the freshly added public log entries to announce who died:
     game.publicState().publicLog (entries with type "dawn"). Announce aloud.
   - If advanceToDay() (or any call) returns a non-null WinResult, go to the
     END screen immediately.
   - Day screen shows the Town Square: game.publicState().players (name, seat,
     alive, ghostVoteAvailable) around a circle; dead players greyed out.
   - Nomination: pick a living nominator and any nominee ->
       const nom = game.nominate(nominatorId, nomineeId);
     Handle nom.type: "virgin" (someone may have been executed instantly —
     show nom.message), or "nomination" (proceed to a vote).
   - Vote: collect the ids of players who raise their hand, then
       game.resolveVote(nom.nomination.id, votersInFavourIds);
     Show the returned vote count + threshold + whether they're "on the block".
     (The engine handles dead players' single ghost vote and the Butler.)
   - Optional Slayer: a day action — game.useSlayer(slayerId, targetId); show
     the returned message.
   - "End Day" -> const win = game.endDay();  // executes whoever's on the block
   - If win is null and !game.isOver -> game.advanceToNight() and back to NIGHT.

5) END SCREEN
   - When game.isOver: show game.result.winner ("good"/"evil") + result.reason.
   - Offer a full reveal using game.grimoire() (every player's true character),
     and a "Play again" button.

KEY API SHAPES (from wherewolf-engine.d.ts):
  - reveals(): { playerId, name, character, characterId, ability, team, isTrue }[]
  - currentNightTurn(): {
      step: { prompt, characterId, targetCount, ... },
      player?: { id, name, character },
      targetsRequired: number,
      validTargets: { id, name, alive }[]
    } | null
  - resolveNight(targetIds: string[]): { info?, data? }
  - nominate(a, b): { type, nomination?, executed?, message, win }
  - resolveVote(nominationId, voterIds): { voteCount, threshold, onBlock, ... }
  - endDay(): WinResult | null      // WinResult = { winner, reason }
  - publicState(): { players, onBlockPlayerId, publicLog, ... }
  - grimoire(): full hidden reveal (for the end screen)

UX / VISUAL:
  - Theme: gothic clocktower / Ravenswood Bluff — deep blues & purples for good,
    blood red for evil, candle-lit parchment feel. Big, legible type.
  - Every "pass the phone" and reveal must be gated behind a deliberate tap/hold
    so a neighbour can't glimpse secret info on the shared device.
  - Players sit in a circle: render the Town Square as a ring of seats.
  - Keep a visible phase/day indicator and a "Storyteller notes" log of public
    events (deaths, nominations, executions) from publicState().publicLog.

Make it a complete, runnable app. Prioritise correctness of the flow and the
pass-the-phone privacy. Do not invent rules — call the engine for every
decision.
```

---

## After it generates

You'll likely iterate a couple of times. Good follow-up prompts:
- "The night screen briefly shows the previous player's info — add a 'pass the phone' gate between every turn."
- "Render the Town Square as a circle of seats with dead players greyed out and a skull icon."
- "Add a confirm dialog before End Day showing who is currently on the block."
- "On the end screen, lay out the full grimoire as a grid of role cards."

If Gemini ever starts writing its own role/ability logic, stop it with:
*"Don't implement game rules — call the methods on the imported `Game` instance instead."*
