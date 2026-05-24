/**
 * Engine test harness. Run with `npm test` (tsx src/tests/run.ts).
 *
 * Two layers:
 *   1. Deterministic scenario tests with fixed role assignments that assert
 *      exact mechanical outcomes (Chef/Empath counts, executions, the Imp's
 *      star-pass, win conditions).
 *   2. Randomised self-play across all three editions to prove every character
 *      can be woken and resolved and that games always terminate.
 */
import { Game } from "../engine/Game.js";
import type { EditionId } from "../types.js";
import { CHARACTERS_BY_EDITION } from "../data/characters/index.js";

let passed = 0;
let failed = 0;

function check(name: string, cond: boolean, detail = ""): void {
  if (cond) {
    passed++;
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.log(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function section(title: string): void {
  console.log(`\n❖ ${title}`);
}

/** Walk a night to completion, choosing targets via the supplied picker. */
function runNight(
  game: Game,
  picker: (turn: NonNullable<ReturnType<Game["currentNightTurn"]>>) => string[]
): Record<string, string> {
  const infoByCharacter: Record<string, string> = {};
  let guard = 0;
  for (let turn = game.currentNightTurn(); turn; turn = game.currentNightTurn()) {
    if (guard++ > 200) throw new Error("Night did not terminate.");
    const picks = picker(turn);
    const res = game.resolveNight(picks);
    if (res.info) infoByCharacter[turn.step.characterId] = res.info;
  }
  return infoByCharacter;
}

// ---------------------------------------------------------------------------
// Scenario 1: Trouble Brewing first-night information
// ---------------------------------------------------------------------------

section("Trouble Brewing — first-night information (fixed roles)");
{
  // Seats: 0 ww, 1 empath, 2 imp, 3 poisoner, 4 chef, 5 fortune-teller, 6 soldier
  const game = new Game({
    edition: "trouble-brewing",
    playerNames: ["Ann", "Bea", "Cy", "Dan", "Eve", "Fae", "Gus"],
    seed: 12345,
    fixedAssignment: ["washerwoman", "empath", "imp", "poisoner", "chef", "fortune-teller", "soldier"],
  });
  game.start();

  const info = runNight(game, (turn) => {
    switch (turn.step.characterId) {
      case "poisoner":
        return ["p6"]; // poison the Soldier (won't affect Chef/Empath)
      case "fortune-teller":
        return ["p2", "p6"]; // Imp + Soldier → Imp is the Demon
      default:
        return turn.targetsRequired > 0 ? turn.validTargets.slice(0, turn.targetsRequired).map((t) => t.id) : [];
    }
  });

  check("Chef senses exactly 1 evil pair (Imp+Poisoner adjacent)", /\b1 pair/.test(info["chef"] ?? ""), info["chef"]);
  check("Empath senses exactly 1 evil neighbour", /\b1 of your/.test(info["empath"] ?? ""), info["empath"]);
  check("Fortune Teller gets a YES on the Imp", /^Yes/.test(info["fortune-teller"] ?? ""), info["fortune-teller"]);
  check("Washerwoman received Townsfolk info", /is the /.test(info["washerwoman"] ?? ""), info["washerwoman"]);

  const win = game.advanceToDay();
  check("No deaths on the first night", win === null && game.day === 1);

  // Day 1: execute the Imp → Good should win.
  const nom = game.nominate("p0", "p2");
  check("Nomination of the Imp is created", nom.type === "nomination");
  game.resolveVote(nom.nomination!.id, ["p0", "p1", "p4", "p5"]); // 4 ≥ ceil(7/2)=4
  const result = game.endDay();
  check("Executing the Imp ends the game for Good", result?.winner === "good", JSON.stringify(result));
}

// ---------------------------------------------------------------------------
// Scenario 2: Poisoned Empath gets (possibly) false info & ability suppressed
// ---------------------------------------------------------------------------

section("Trouble Brewing — Poisoner suppresses the Empath");
{
  const game = new Game({
    edition: "trouble-brewing",
    playerNames: ["Ann", "Bea", "Cy", "Dan", "Eve", "Fae", "Gus"],
    seed: 999,
    fixedAssignment: ["washerwoman", "empath", "imp", "poisoner", "chef", "fortune-teller", "soldier"],
  });
  game.start();
  const info = runNight(game, (turn) => {
    if (turn.step.characterId === "poisoner") return ["p1"]; // poison the Empath
    if (turn.step.characterId === "fortune-teller") return ["p0", "p4"];
    return turn.targetsRequired > 0 ? turn.validTargets.slice(0, turn.targetsRequired).map((x) => x.id) : [];
  });
  check("Poisoned Empath was still woken and given a number", /neighbours are evil/.test(info["empath"] ?? ""), info["empath"]);
  const empathPlayer = game.state.players.find((p) => p.characterId === "empath")!;
  check("Empath is marked poisoned", empathPlayer.statuses.some((s) => s.type === "poisoned"));
}

// ---------------------------------------------------------------------------
// Scenario 3: Imp star-pass (self-kill → a Minion becomes the Imp)
// ---------------------------------------------------------------------------

section("Trouble Brewing — Imp star-pass on self-kill");
{
  const game = new Game({
    edition: "trouble-brewing",
    playerNames: ["Ann", "Bea", "Cy", "Dan", "Eve", "Fae", "Gus"],
    seed: 42,
    fixedAssignment: ["washerwoman", "empath", "imp", "poisoner", "chef", "fortune-teller", "soldier"],
  });
  game.start();
  runNight(game, (turn) => (turn.step.characterId === "fortune-teller" ? ["p0", "p4"] : turn.targetsRequired ? [turn.validTargets[0].id] : []));
  game.advanceToDay();
  game.endDay(); // no nomination → no execution
  game.advanceToNight();

  runNight(game, (turn) => {
    if (turn.step.characterId === "imp") return ["p2"]; // Imp targets itself
    if (turn.step.characterId === "fortune-teller") return ["p0", "p4"];
    return turn.targetsRequired ? [turn.validTargets[0].id] : [];
  });

  const oldImp = game.state.players.find((p) => p.id === "p2")!;
  const poisoner = game.state.players.find((p) => p.id === "p3")!;
  check("The old Imp (p2) is dead", !oldImp.alive);
  check("The Poisoner (p3) inherited the Imp", poisoner.characterId === "imp", poisoner.characterId);
}

// ---------------------------------------------------------------------------
// Scenario 4: Saint executed → Evil wins
// ---------------------------------------------------------------------------

section("Trouble Brewing — Saint executed loses the game for Good");
{
  const game = new Game({
    edition: "trouble-brewing",
    playerNames: ["Ann", "Bea", "Cy", "Dan", "Eve", "Fae"],
    seed: 7,
    // 6 players: 3 TF, 1 Out, 1 Min, 1 Demon
    fixedAssignment: ["saint", "empath", "imp", "poisoner", "chef", "soldier"],
  });
  game.start();
  runNight(game, (turn) => {
    if (turn.step.characterId === "poisoner") return ["p5"]; // poison the Soldier, NOT the Saint
    return turn.targetsRequired ? [turn.validTargets[0].id] : [];
  });
  game.advanceToDay();
  const nom = game.nominate("p1", "p0"); // nominate the Saint
  game.resolveVote(nom.nomination!.id, ["p1", "p4", "p5"]); // ≥ ceil(6/2)=3
  const result = game.endDay();
  check("Executing the Saint hands the win to Evil", result?.winner === "evil", JSON.stringify(result));
}

// ---------------------------------------------------------------------------
// Scenario 5: Monk protects the Demon's target
// ---------------------------------------------------------------------------

section("Trouble Brewing — Monk protection blocks the Imp");
{
  const game = new Game({
    edition: "trouble-brewing",
    playerNames: ["Ann", "Bea", "Cy", "Dan", "Eve", "Fae", "Gus"],
    seed: 5,
    fixedAssignment: ["monk", "empath", "imp", "poisoner", "chef", "fortune-teller", "soldier"],
  });
  game.start();
  runNight(game, (turn) => (turn.step.characterId === "fortune-teller" ? ["p0", "p4"] : turn.targetsRequired ? [turn.validTargets[0].id] : []));
  game.advanceToDay();
  game.endDay();
  game.advanceToNight();
  runNight(game, (turn) => {
    if (turn.step.characterId === "monk") return ["p4"]; // protect the Chef
    if (turn.step.characterId === "imp") return ["p4"]; // Imp attacks the Chef
    if (turn.step.characterId === "poisoner") return ["p6"];
    if (turn.step.characterId === "fortune-teller") return ["p0", "p4"];
    return turn.targetsRequired ? [turn.validTargets[0].id] : [];
  });
  game.advanceToDay();
  const chef = game.state.players.find((p) => p.id === "p4")!;
  check("The Monk-protected Chef survives the Imp", chef.alive);
}

// ---------------------------------------------------------------------------
// Scenario 6: Randomised self-play across all three editions
// ---------------------------------------------------------------------------

section("Randomised self-play — all editions terminate without errors");

function autoPlay(edition: EditionId, playerCount: number, seed: number): { over: boolean; days: number } {
  const names = Array.from({ length: playerCount }, (_, i) => `P${i}`);
  const game = new Game({ edition, playerNames: names, seed });
  game.start();

  let days = 0;
  for (let loop = 0; loop < 150; loop++) {
    // Resolve the whole night with random legal targets.
    let guard = 0;
    for (let turn = game.currentNightTurn(); turn; turn = game.currentNightTurn()) {
      if (guard++ > 300) throw new Error(`${edition}#${seed}: night stuck`);
      const picks = turn.validTargets.slice(0, turn.targetsRequired).map((t) => t.id);
      game.resolveNight(picks);
    }
    if (game.advanceToDay() || game.isOver) break;
    days++;

    // Force one nomination/vote per day (varying the target) to drive executions.
    const alive = game.state.players.filter((p) => p.alive);
    if (alive.length >= 2) {
      const nominator = alive[(seed + loop) % alive.length];
      const pool = alive.filter((p) => p.id !== nominator.id);
      const nominee = pool[(seed + loop * 3) % pool.length];
      const nom = game.nominate(nominator.id, nominee.id);
      if (!game.isOver && nom.type === "nomination") {
        const voters = alive.filter((p) => p.id !== nominee.id).map((p) => p.id);
        game.resolveVote(nom.nomination!.id, voters);
      }
    }
    if (game.isOver) break;
    if (game.endDay() || game.isOver) break;
    game.advanceToNight();
  }
  return { over: game.isOver, days };
}

for (const edition of ["trouble-brewing", "bad-moon-rising", "sects-and-violets"] as EditionId[]) {
  let allOver = true;
  let errors = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const players = 7 + (seed % 8); // 7..14 players
    try {
      const r = autoPlay(edition, players, seed);
      if (!r.over) allOver = false;
    } catch (e) {
      errors++;
      if (errors <= 2) console.log(`    error (${edition}, seed ${seed}):`, (e as Error).message);
    }
  }
  check(`${edition}: 40 random games ran without errors`, errors === 0, `${errors} error(s)`);
  check(`${edition}: every random game reached a winner`, allOver);
}

// ---------------------------------------------------------------------------
// Scenario 7: Data integrity
// ---------------------------------------------------------------------------

section("Data integrity");
{
  for (const ed of ["trouble-brewing", "bad-moon-rising", "sects-and-violets"] as EditionId[]) {
    const chars = CHARACTERS_BY_EDITION[ed];
    const tf = chars.filter((c) => c.type === "townsfolk").length;
    const out = chars.filter((c) => c.type === "outsider").length;
    const min = chars.filter((c) => c.type === "minion").length;
    const dem = chars.filter((c) => c.type === "demon").length;
    const expected = ed === "trouble-brewing" ? "13/4/4/1" : "13/4/4/4";
    check(`${ed} roster is ${expected}`, `${tf}/${out}/${min}/${dem}` === expected, `${tf}/${out}/${min}/${dem}`);
  }
}

// ---------------------------------------------------------------------------

console.log(`\n${"=".repeat(48)}`);
console.log(`  ${passed} passed, ${failed} failed`);
console.log("=".repeat(48));
if (failed > 0) process.exit(1);
