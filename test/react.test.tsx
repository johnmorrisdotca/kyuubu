// @vitest-environment jsdom

import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, StrictMode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { parseCuboidMove, solvedCuboid, turnCuboid } from "../src/cuboid/index.ts";
import { parseMove, solvedCube, turnCube } from "../src/index.ts";
import { Kyuubu, KyuubuCuboid, type KyuubuCuboidHandle, type KyuubuHandle, KyuubuMoves } from "../src/react.tsx";

afterEach(cleanup);

describe("the React cube", () => {
  it("keeps the same cube when controlled state, language and input change", async () => {
    const user = userEvent.setup();
    const ref = createRef<KyuubuHandle>();
    const onTurn = vi.fn();
    const right = parseMove("R", 3)!;
    const mixed = turnCube(solvedCube(3), 3, right);
    const page = render(
      <StrictMode>
        <Kyuubu ref={ref} size={3} locale="en" keyboard="page" turnMs={0} onTurn={onTurn} data-testid="cube" />
      </StrictMode>,
    );
    const root = screen.getByLabelText("A 3×3 cube");
    expect(screen.getByTestId("cube").querySelectorAll("[data-slot]")).toHaveLength(54);
    await user.keyboard("r");
    expect(ref.current?.state()).toBe(mixed);
    expect(onTurn).toHaveBeenCalledExactlyOnceWith(right, mixed);

    page.rerender(
      <StrictMode>
        <Kyuubu ref={ref} size={3} state={solvedCube(3)} locale="ja" keyboard="page" turnMs={0} interactive={false} />
      </StrictMode>,
    );
    expect(screen.getByLabelText("3×3のキューブ")).toBe(root);
    expect(ref.current?.state()).toBe(solvedCube(3));
    await user.keyboard("r");
    expect(ref.current?.state()).toBe(solvedCube(3));

    page.unmount();
    await user.keyboard("r");
    expect(onTurn).toHaveBeenCalledTimes(1);
    expect(ref.current).toBeNull();
  });

  it("keeps imperative turns silent unless asked to report and rebuilds for another size", () => {
    const ref = createRef<KyuubuHandle>();
    const onTurn = vi.fn();
    const moves = [parseMove("R", 2)!, parseMove("U2", 2)!];
    const page = render(<Kyuubu ref={ref} size={2} locale="en" onTurn={onTurn} />);
    const first = screen.getByLabelText("A 2×2 cube");
    const mixed = turnCube(solvedCube(2), 2, moves[0]);

    act(() => ref.current?.turn(moves[0], { animate: false }));
    expect(first.getAttribute("data-state")).toBe(mixed);
    expect(onTurn).not.toHaveBeenCalled();
    act(() => ref.current?.turn(moves[1], { animate: false, report: true }));
    expect(onTurn).toHaveBeenCalledExactlyOnceWith(moves[1], turnCube(mixed, 2, moves[1]));

    page.rerender(<Kyuubu ref={ref} size={4} locale="en" onTurn={onTurn} />);
    expect(first.isConnected).toBe(false);
    expect(screen.getByLabelText("A 4×4 cube").querySelectorAll("[data-slot]")).toHaveLength(96);
    expect(ref.current?.state()).toBe(solvedCube(4));
  });
});

describe("the React cuboid", () => {
  it("keeps the same puzzle for equal sides, updates the handlers and removes the keys on unmount", async () => {
    const user = userEvent.setup();
    const dims = [2, 3, 3] as const;
    const ref = createRef<KyuubuCuboidHandle>();
    const onTurn = vi.fn();
    const nextTurn = vi.fn();
    const onLook = vi.fn();
    const right = parseCuboidMove("R", dims)!;
    const solved = solvedCuboid(dims);
    const mixed = turnCuboid(solved, dims, right);
    const page = render(
      <StrictMode>
        <KyuubuCuboid ref={ref} dims={dims} locale="en" keyboard="page" turnMs={0} onTurn={onTurn} data-testid="box" />
      </StrictMode>,
    );
    const root = screen.getByLabelText("A 2×3×3 cuboid");
    expect(screen.getByTestId("box").style.position).toBe("relative");
    expect(root.querySelectorAll("[data-slot]")).toHaveLength(42);
    await user.keyboard("r");
    expect(ref.current?.state()).toBe(mixed);
    expect(onTurn).toHaveBeenCalledExactlyOnceWith(right, mixed);

    page.rerender(
      <StrictMode>
        <KyuubuCuboid
          ref={ref}
          dims={[2, 3, 3]}
          state={solved}
          locale="ja"
          keyboard="page"
          turnMs={0}
          onTurn={nextTurn}
          onLook={onLook}
          interactive={false}
        />
      </StrictMode>,
    );
    expect(screen.getByLabelText("2×3×3の直方体パズル")).toBe(root);
    expect(ref.current?.state()).toBe(solved);
    await user.keyboard("r");
    expect(nextTurn).not.toHaveBeenCalled();
    act(() => ref.current?.resetLook());
    expect(onLook).toHaveBeenCalledExactlyOnceWith(-35, 28);
    act(() => ref.current?.setState(mixed));
    expect(root.dataset.state).toBe(mixed);
    act(() => ref.current?.setState(solved));
    act(() => ref.current?.turn(right, { animate: false }));
    expect(nextTurn).not.toHaveBeenCalled();
    expect(root.dataset.state).toBe(mixed);
    act(() => ref.current?.turn(right, { animate: false, report: true }));
    expect(nextTurn).toHaveBeenCalledExactlyOnceWith(right, turnCuboid(mixed, dims, right));
    act(() => ref.current?.setTheme({ colours: { U: "#ff00aa" } }));
    expect(root.querySelector<HTMLElement>('[data-face="U"] > div')?.style.backgroundColor).toBe("rgb(255, 0, 170)");

    page.unmount();
    await user.keyboard("{ArrowRight}");
    expect(onLook).toHaveBeenCalledTimes(1);
    expect(ref.current).toBeNull();
  });

  it("keeps a turn when renamed and follows the page when the locale is removed", () => {
    const ref = createRef<KyuubuCuboidHandle>();
    const dims = [2, 3, 3] as const;
    const right = parseCuboidMove("R", dims)!;
    const mixed = turnCuboid(solvedCuboid(dims), dims, right);
    const page = render(<KyuubuCuboid ref={ref} dims={dims} locale="ja" />);
    const root = screen.getByLabelText("2×3×3の直方体パズル");
    act(() => ref.current?.turn(right, { animate: false }));
    page.rerender(<KyuubuCuboid ref={ref} dims={dims} />);
    expect(screen.getByLabelText("A 2×3×3 cuboid")).toBe(root);
    page.rerender(<KyuubuCuboid ref={ref} dims={dims} label="Box" />);
    expect(screen.getByLabelText("Box").dataset.state).toBe(mixed);
    page.rerender(<KyuubuCuboid ref={ref} dims={dims} label="New box" state={solvedCuboid(dims)} />);
    expect(screen.getByLabelText("New box").dataset.state).toBe(solvedCuboid(dims));
  });

  it("rebuilds for different sides and uses the new puzzle's solved state", () => {
    const ref = createRef<KyuubuCuboidHandle>();
    const page = render(<KyuubuCuboid ref={ref} dims={[2, 3, 3]} label="Box" />);
    const first = screen.getByLabelText("Box");
    act(() => ref.current?.turn(parseCuboidMove("R", [2, 3, 3])!, { animate: false }));
    page.rerender(<KyuubuCuboid ref={ref} dims={[3, 3, 1]} label="Box" className="puzzle" style={{ width: 300 }} />);
    expect(first.isConnected).toBe(false);
    expect(screen.getByLabelText("Box").querySelectorAll("[data-slot]")).toHaveLength(30);
    expect(ref.current?.state()).toBe(solvedCuboid([3, 3, 1]));
    expect(page.container.firstElementChild?.className).toBe("puzzle");
  });
});

describe("the React move list", () => {
  it("finds the solve with the keyboard and preserves selection when the list is renamed", async () => {
    const user = userEvent.setup();
    const onPick = vi.fn();
    const nextPick = vi.fn();
    const scramble = { label: "Scramble", items: [{ code: "R", label: "Scramble right" }] };
    const solve = { label: "Solve", main: true, items: [{ code: "R'", label: "Undo right" }] };
    const page = render(<KyuubuMoves label="Moves" groups={[]} onPick={onPick} />);
    expect(within(screen.getByRole("group", { name: "Moves" })).queryByRole("button")).toBeNull();

    page.rerender(<KyuubuMoves label="Moves" groups={[scramble, solve]} onPick={onPick} />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Scramble right" }));
    await user.keyboard("{Home}");
    expect(onPick).toHaveBeenCalledExactlyOnceWith(1, 1, 0);
    const picked = screen.getByRole("button", { name: "Undo right" });
    expect(document.activeElement).toBe(picked);

    page.rerender(<KyuubuMoves label="Moves" groups={[scramble, solve]} current={1} onPick={nextPick} />);
    expect(screen.getByRole("button", { name: "Undo right" })).toBe(picked);
    expect(picked.getAttribute("aria-current")).toBe("step");

    page.rerender(<KyuubuMoves label="Replay" groups={[scramble, solve]} current={1} onPick={nextPick} />);
    const renamed = within(screen.getByRole("group", { name: "Replay" })).getByRole("button", { name: "Undo right" });
    expect(renamed.getAttribute("aria-current")).toBe("step");
    await user.click(renamed);
    expect(nextPick).toHaveBeenCalledExactlyOnceWith(1, 1, 0);
  });
});
