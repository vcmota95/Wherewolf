/**
 * A tiny, fast, seedable pseudo-random number generator (mulberry32).
 *
 * The engine routes EVERY random choice (role distribution, which "wrong"
 * player to show alongside true info, the Fortune Teller's red herring, false
 * info for poisoned players, etc.) through one of these so that a game can be
 * perfectly reproduced from its seed — invaluable for tests and for "replay"
 * features in the UI.
 */
export class Rng {
  private state: number;

  constructor(seed?: number) {
    // Derive a 32-bit seed; fall back to a time-based seed when none given.
    const s = seed ?? (Date.now() ^ Math.floor(Math.random() * 0xffffffff));
    this.state = s >>> 0;
  }

  /** Float in [0, 1). */
  next(): number {
    this.state |= 0;
    this.state = (this.state + 0x6d2b79f5) | 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Integer in [0, maxExclusive). */
  int(maxExclusive: number): number {
    return Math.floor(this.next() * maxExclusive);
  }

  /** Pick one element of an array (undefined if empty). */
  pick<T>(arr: readonly T[]): T | undefined {
    if (arr.length === 0) return undefined;
    return arr[this.int(arr.length)];
  }

  /** Return a new array with `n` distinct elements sampled from `arr`. */
  sample<T>(arr: readonly T[], n: number): T[] {
    return this.shuffle(arr).slice(0, n);
  }

  /** Return a shuffled copy (Fisher–Yates) without mutating the input. */
  shuffle<T>(arr: readonly T[]): T[] {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = this.int(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  /** True with the given probability (default 0.5). */
  chance(p = 0.5): boolean {
    return this.next() < p;
  }
}
