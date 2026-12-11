// @vitest-environment jsdom

import { within } from "@testing-library/dom";
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";

import { CUBOID_ELEMENT_NAME, defineCuboid, type KyuubuCuboidElement } from "../src/cuboid/element.ts";
import { solvedCuboid } from "../src/cuboid/index.ts";
import { CUBE_ELEMENT_NAME, defineCube, type KyuubuCubeElement } from "../src/element.ts";
import { solvedCube } from "../src/index.ts";
import { defineScramble, type KyuubuScrambleElement, SCRAMBLE_ELEMENT_NAME } from "../src/scramble-element.ts";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("custom elements", () => {
  it("registers a cube under another name and bubbles progress and completion while connected", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    defineCube();
    defineCube("test-kyuubu-cube");
    const registered = customElements.get("test-kyuubu-cube");
    defineCube("test-kyuubu-cube");
    expect(customElements.get("test-kyuubu-cube")).toBe(registered);
    expect(registered).not.toBe(customElements.get(CUBE_ELEMENT_NAME));

    const holder = document.createElement("section");
    const cube = document.createElement("test-kyuubu-cube") as KyuubuCubeElement;
    const onStep = vi.fn();
    const onEnd = vi.fn();
    holder.addEventListener("kyuubu-step", onStep);
    holder.addEventListener("kyuubu-end", onEnd);
    cube.size = 2;
    cube.scramble = "R";
    cube.moves = "R'";
    cube.time = 1;
    cube.controls = false;
    holder.append(cube);
    document.body.append(holder);
    onTestFinished(() => holder.remove());

    expect(cube.getAttribute("controls")).toBe("false");
    expect(within(cube).queryByRole("button", { name: "Play" })).toBeNull();
    expect(cube.status).toMatchObject({ position: 0, total: 1, playing: false });
    cube.play();
    expect(onStep).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: expect.objectContaining({ position: 1 }) }),
    );
    vi.advanceTimersByTime(1000);
    expect(cube.status).toMatchObject({ position: 1, ended: true, playing: false });
    expect(within(cube).getByLabelText("A 2×2 cube").getAttribute("data-state")).toBe(solvedCube(2));
    expect(onEnd).toHaveBeenCalledTimes(1);

    cube.play();
    cube.remove();
    vi.runAllTimers();
    expect(cube.status).toBeNull();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it("redraws a cuboid when its reflected dimensions are repaired", () => {
    defineCuboid();
    const cuboid = document.createElement(CUBOID_ELEMENT_NAME) as KyuubuCuboidElement;
    cuboid.dims = "2x2x0";
    cuboid.scramble = "U2";
    cuboid.moves = "U2";
    document.body.append(cuboid);
    onTestFinished(() => cuboid.remove());
    const ui = within(cuboid);
    expect(ui.getByText(/each side is a whole number from 1 to 7/).hidden).toBe(false);
    expect(cuboid.status).toBeNull();

    cuboid.dims = "2×3×3";
    expect(ui.queryByText(/each side is a whole number/)).toBeNull();
    expect(cuboid.status).toMatchObject({ position: 0, total: 1, ended: false });
    cuboid.seek(1);
    expect(cuboid.status).toMatchObject({ position: 1, ended: true });
    expect(cuboid.querySelector("[data-kyuubu-cuboid]")?.getAttribute("data-state")).toBe(solvedCuboid([2, 3, 3]));
    cuboid.remove();
    expect(cuboid.status).toBeNull();
  });

  it("changes the scramble pace without replacing the puzzle and stops scheduling when paused", () => {
    vi.useFakeTimers();
    defineScramble();
    const widget = document.createElement(SCRAMBLE_ELEMENT_NAME) as KyuubuScrambleElement;
    widget.size = 2;
    widget.seed = "practice";
    widget.pace = "fast";
    widget.paused = true;
    document.body.append(widget);
    onTestFinished(() => widget.remove());
    const first = widget.cube;
    expect(first?.state).toBe(solvedCube(2));
    expect(widget.running).toBe(false);
    widget.pace = "2";
    widget.paused = false;
    expect(widget.running).toBe(true);
    vi.advanceTimersByTime(1999);
    expect(widget.cube).toBe(first);
    expect(first?.state).toBe(solvedCube(2));
    vi.advanceTimersByTime(1);
    const mixed = first?.state;
    expect(mixed).not.toBe(solvedCube(2));
    widget.pause();
    vi.advanceTimersByTime(4000);
    expect(first?.state).toBe(mixed);
    widget.remove();
    expect(widget.cube).toBeNull();
    expect(widget.running).toBe(false);
  });
});
