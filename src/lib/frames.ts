import type { Measurement } from "@/lib/speed";

/**
 * Picks at most 5 different pictures of the loading page, up to the moment its
 * main content appears, within `budget` characters.
 *
 * Google takes the pictures during a fast load, but reports the load time (`lcp`)
 * converted to a slow phone. `observed` is the load time of that same fast load,
 * so it converts the time of the pictures too.
 */
export function pickFrames(
  shots: { timing: number; data: string }[],
  lcp: number | undefined,
  observed: number | undefined,
  budget: number,
): Measurement["frames"] {
  if (!lcp || !observed) return [];
  const states: Measurement["frames"] = [];
  shots.forEach((s, i) => {
    const before = i ? shots[i - 1] : undefined;
    const from = before?.timing ?? 0;
    if (from >= observed || s.data === before?.data) return;
    // the change happened somewhere since the previous picture
    const t = Math.min((s.timing * lcp) / observed, lcp);
    states.push({ t: Math.round(t), src: s.data });
  });
  for (let n = Math.min(5, states.length); n > 0; n--) {
    const last = states.length - 1;
    const frames = Array.from(
      { length: n },
      (_, i) => states[n === 1 ? last : Math.round((i * last) / (n - 1))],
    );
    if (frames.reduce((a, f) => a + f.src.length, 0) <= budget) return frames;
  }
  return [];
}

/** The picture of the page at a given moment; undefined before the first one. */
export const stateAt = (frames: Measurement["frames"], t: number) =>
  frames.findLast((f) => f.t <= Math.round(t))?.src;

/** A screen of one single colour: such a picture compresses to almost nothing. */
export const isBlank = (src: string) => src.length < 2000;
