// @vitest-environment jsdom

import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { type CubeMove, CubeView, parseMove, solvedCube } from "../src/index.ts";

const FRONT_MIDDLE = 22;

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** The middle of a sticker as it is drawn now, in pixels from the cube's middle, read off its own transform. */
function drawnMiddle(sticker: HTMLElement): { x: number; y: number } {
  const [, lens, matrix] = /^perspective\(([\d.]+)px\) matrix3d\((.+)\)$/.exec(sticker.style.transform)!;
  const [x, y, z] = matrix.split(",").map(Number).slice(12);
  const near = Number(lens) / (Number(lens) - z);
  return { x: x * near, y: y * near };
}

/** A finger put down on the middle of the front's middle sticker this long after a turn of its row began, then drawn slowly down the cube. */
function dragAfter(ms: number | null): { moves: CubeMove[]; moved: number } {
  const host = document.createElement("div");
  document.body.append(host);
  const moves: CubeMove[] = [];
  const cube = new CubeView(host, { size: 3, state: solvedCube(3), turnMs: 160, onTurn: (move) => moves.push(move) });
  // jsdom lays nothing out: the cube's box, at the size it is drawn where it has none, with its middle at 0, 0.
  host.querySelector("[data-kyuubu]")!.getBoundingClientRect = () => new DOMRect(-270, -270, 540, 540);
  const sticker = host.querySelector<HTMLElement>(`[data-slot="${FRONT_MIDDLE}"]`)!;
  const rest = drawnMiddle(sticker);
  if (ms !== null) {
    cube.turn(parseMove("E", 3)!);
    vi.advanceTimersByTime(ms);
  }
  const from = drawnMiddle(sticker);
  const touch = (type: string, down: number) =>
    sticker.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        pointerId: 1,
        pointerType: "touch",
        clientX: from.x,
        clientY: from.y + down,
      }),
    );
  touch("pointerdown", 0);
  for (let down = 6; down <= 120; down += 6) {
    touch("pointermove", down);
    vi.advanceTimersByTime(40);
  }
  touch("pointerup", 120);
  vi.advanceTimersByTime(1000);
  cube.destroy();
  host.remove();
  return { moves, moved: Math.hypot(from.x - rest.x, from.y - rest.y) };
}

it("a finger on the middle of a sticker turns one layer, on a cube at rest and on a row still turning", () => {
  expect(dragAfter(null).moves).toHaveLength(1);
  for (let ms = 16; ms <= 144; ms += 16) {
    const { moves, moved } = dragAfter(ms);
    expect(moved, `the sticker had moved ${ms}ms into the turn`).toBeGreaterThan(5);
    expect(moves, `${ms}ms into the turn, ${Math.round(moved)}px from where the sticker rests`).toHaveLength(1);
  }
});
