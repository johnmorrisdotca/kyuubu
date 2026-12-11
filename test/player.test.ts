// @vitest-environment jsdom

import { fireEvent, within } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";

import { type CuboidDims, solvedCuboid } from "../src/cuboid/index.ts";
import { mountCuboidPlayer } from "../src/cuboid/play.ts";
import { CubeView, mountGuide, parseMove, solvedCube, turnCube } from "../src/index.ts";
import { mountPlayer } from "../src/player.ts";

function hostForTest(): HTMLElement {
  const host = document.createElement("div");
  document.body.append(host);
  onTestFinished(() => host.remove());
  return host;
}

beforeEach(() => vi.stubGlobal("matchMedia", () => ({ matches: true })));
afterEach(() => vi.unstubAllGlobals());

describe("mountPlayer", () => {
  it("reports a bad reconstruction and lets the viewer load and scrub a valid one", async () => {
    const host = hostForTest();
    const user = userEvent.setup();
    const player = mountPlayer(host, { scramble: "R", solution: "Q", locale: "en", animateScrub: false });
    onTestFinished(player.destroy);
    const ui = within(host);
    const cube = ui.getByLabelText("A 3×3 cube");
    expect(player.status).toBeNull();
    expect(ui.getByText("“Q” is not a move (line 1, place 1).").hidden).toBe(false);
    expect(ui.queryByRole("slider")).toBeNull();

    player.load({ size: 3, scramble: "R U", solution: "U' R'" });
    expect(ui.queryByText(/is not a move/)).toBeNull();
    expect(ui.getByLabelText("A 3×3 cube")).toBe(cube);
    const slider = ui.getByRole("slider", { name: "Where in the solve" });
    const forward = ui.getByRole("button", { name: "Forward" });
    expect(cube.getAttribute("data-state")).not.toBe(solvedCube(3));
    await user.click(forward);
    expect(player.status?.position).toBe(1);
    expect(cube.getAttribute("data-state")).toBe(turnCube(solvedCube(3), 3, parseMove("R", 3)!));
    expect(slider.getAttribute("aria-label")).toBe("Where in the solve");

    fireEvent.input(slider, { target: { value: "2" } });
    expect(player.status).toMatchObject({ position: 2, ended: true });
    expect(cube.getAttribute("data-state")).toBe(solvedCube(3));
    player.setLocale("ja");
    expect(ui.getByLabelText("3×3のキューブ")).toBe(cube);
    expect(host.querySelector("[data-kyuubu-player]")?.getAttribute("lang")).toBe("ja");
  });

  it("returns a guided turn to the replay at the same move", async () => {
    const host = hostForTest();
    const user = userEvent.setup();
    const player = mountPlayer(host, { size: 3, scramble: "R U", solution: "U' R'", locale: "en" });
    onTestFinished(player.destroy);
    const ui = within(host);
    const follow = ui.getByRole("button", { name: "Turn it yourself" });
    await user.click(follow);
    expect(follow.getAttribute("aria-pressed")).toBe("true");
    const guide = ui.getByRole("group", { name: "What to turn next" });
    await user.click(within(guide).getByRole("button", { name: "Turn it for me" }));
    expect(guide.getAttribute("data-done")).toBe("1");

    await user.click(follow);
    expect(ui.queryByRole("group", { name: "What to turn next" })).toBeNull();
    expect(follow.getAttribute("aria-pressed")).toBe("false");
    expect(player.status?.position).toBe(1);
    await user.click(ui.getByRole("button", { name: "Forward" }));
    expect(ui.getByLabelText("A 3×3 cube").getAttribute("data-state")).toBe(solvedCube(3));
  });
});

describe("mountCuboidPlayer", () => {
  it("refuses a quarter turn across a rectangular slice and recovers with a half turn", async () => {
    const dims: CuboidDims = [2, 3, 3];
    const host = hostForTest();
    const user = userEvent.setup();
    const player = mountCuboidPlayer(host, { dims, scramble: "U", solution: "U2", locale: "en" });
    onTestFinished(player.destroy);
    const ui = within(host);
    expect(player.status).toBeNull();
    expect(ui.getByText(/it only makes half turns\. Write “U2”/).hidden).toBe(false);
    expect(ui.queryByRole("slider")).toBeNull();

    player.load({ dims, scramble: "U2 R", solution: "R' U2" });
    expect(player.plan?.solved).toBe(true);
    expect(player.view.state).not.toBe(solvedCuboid(dims));
    const forward = ui.getByRole("button", { name: "Forward" });
    forward.focus();
    await user.keyboard("{End}");
    expect(player.status).toMatchObject({ position: 2, ended: true });
    expect(player.view.state).toBe(solvedCuboid(dims));
    await user.click(ui.getByRole("button", { name: "To the scramble" }));
    expect(player.view.state).toBe(player.plan?.start);
    expect(player.status).toMatchObject({ position: 0, ended: false });
  });
});

describe("mountGuide", () => {
  it("reverses a wrong turn and completes the solve only after the intended move", async () => {
    const stage = hostForTest();
    const host = hostForTest();
    const user = userEvent.setup();
    const right = parseMove("R", 3)!;
    const start = turnCube(solvedCube(3), 3, right);
    const cube = new CubeView(stage, { size: 3, state: start, turnMs: 0 });
    onTestFinished(() => cube.destroy());
    const onEnd = vi.fn();
    const guide = mountGuide(host, cube, { moves: [parseMove("R'", 3)!], onEnd });
    onTestFinished(guide.destroy);
    const ui = within(host);

    cube.turn(parseMove("U", 3)!, { animate: false, report: true });
    expect(ui.getByRole("alert").textContent).toContain("U");
    expect(onEnd).not.toHaveBeenCalled();
    await user.click(ui.getByRole("button", { name: "Take it back" }));
    expect(cube.state).toBe(start);
    expect(ui.queryByRole("alert")).toBeNull();
    await user.click(ui.getByRole("button", { name: "Turn it for me" }));
    expect(cube.state).toBe(solvedCube(3));
    expect(ui.queryByRole("button", { name: "Turn it for me" })).toBeNull();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
