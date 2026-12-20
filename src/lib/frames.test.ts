import { expect, test } from "vitest";
import { isBlank, pickFrames, stateAt } from "./frames";

const shot = (timing: number, data: string) => ({ timing, data });

test("drops repeated and late pictures, and uses the time scale of the load time", () => {
  const shots = [
    shot(375, "blank"),
    shot(750, "page"),
    shot(1125, "page"),
    shot(1500, "later"),
  ];
  expect(pickFrames(shots, 1276, 459, 1000)).toEqual([
    { t: 1042, src: "blank" },
    { t: 1276, src: "page" },
  ]);
});

test("keeps at most five pictures, with the first and the last", () => {
  const shots = Array.from({ length: 8 }, (_, i) =>
    shot((i + 1) * 100, `p${i + 1}`),
  );
  const frames = pickFrames(shots, 800, 800, 1000);
  expect(frames).toHaveLength(5);
  expect(frames[0].src).toBe("p1");
  expect(frames[4].src).toBe("p8");
});

test("fewer pictures when they are too large, none without a load time", () => {
  const shots = [shot(100, "a".repeat(60)), shot(200, "b".repeat(60))];
  expect(pickFrames(shots, 200, 200, 100)).toHaveLength(1);
  expect(pickFrames(shots, 200, 200, 50)).toEqual([]);
  expect(pickFrames(shots, undefined, 200, 1000)).toEqual([]);
  expect(pickFrames(shots, 200, undefined, 1000)).toEqual([]);
});

test("shows the page as it was at a given moment", () => {
  const frames = [
    { t: 500, src: "blank" },
    { t: 1742, src: "page" },
  ];
  expect(stateAt(frames, 400)).toBeUndefined();
  expect(stateAt(frames, 1741)).toBe("blank");
  expect(stateAt(frames, 1741.6)).toBe("page");
  expect(stateAt(frames, 9000)).toBe("page");
});

test("an empty screen is recognised by its tiny picture", () => {
  // Google's pictures of an empty page are about 1400 characters
  expect(isBlank("x".repeat(1427))).toBe(true);
  expect(isBlank("x".repeat(8000))).toBe(false);
});
