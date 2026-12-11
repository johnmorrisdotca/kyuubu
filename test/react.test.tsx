// @vitest-environment jsdom

import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, StrictMode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { parseMove, solvedCube, turnCube } from "../src/index.ts";
import { Kyuubu, type KyuubuHandle, KyuubuMoves } from "../src/react.tsx";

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
