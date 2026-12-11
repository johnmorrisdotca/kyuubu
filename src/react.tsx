import { type CSSProperties, type Ref, useEffect, useImperativeHandle, useRef } from "react";

import type { CubeFace } from "./cube.ts";
import { type MoveListHandle, type MoveListOptions, mountMoveList } from "./move-list.ts";
import { CUBE_SCALE_INTERACTIVE } from "./scale.ts";
import type { CubeMove } from "./types.ts";
import { type CubeTheme, CubeView, type CubeViewOptions } from "./view/view.ts";

/** What a parent can ask of the cube on the screen.
 *
 * @example
 * ```ts no-run
 * import type { KyuubuHandle } from "@johnmorrisdotca/kyuubu/react";
 *
 * import { createRef } from "react";
 *
 * const handle = createRef<KyuubuHandle>();
 * handle.current?.resetLook();
 * console.log(handle.current?.state());
 * ```
 */
export type KyuubuHandle = {
  /** Turn a layer, animated; told to `onTurn` only when `report` is set. */
  turn: (move: CubeMove, options?: { report?: boolean; animate?: boolean }) => void;
  /** Put the stickers as given, at once. */
  setState: (state: string) => void;
  /** Back to the way it was first seen. */
  resetLook: () => void;
  /** Change its colours, its plastic or the shape of its stickers, without redrawing it. */
  setTheme: (theme: CubeTheme) => void;
  /** The stickers once every turn asked for is done. */
  state: () => string;
  /** Scramble the cube with these turns: the last few turn quickly and the rest are made at once, unless `animate` is false or the cube was made with `animateScramble: false`. */
  scramble: (moves: readonly CubeMove[], options?: { animate?: boolean }) => void;
  /** Show on the cube how to make these moves (the layer lit, an arrow the way to drag), or nothing with null. The `hint` prop does the same. */
  showHint: (moves: CubeMove | readonly CubeMove[] | null) => void;
};

/** The component's props: every option of `CubeView`, a `state` the parent may keep, and the box's `className`, `style` and `data-*`.
 *
 * @example
 * ```ts
 * import type { KyuubuProps } from "@johnmorrisdotca/kyuubu/react";
 *
 *
 * const value: KyuubuProps = { size: 3, interactive: true, "data-puzzle": "daily" };
 * console.log(value.size);
 * ```
 */
export type KyuubuProps = Omit<CubeViewOptions, "state"> & {
  /**
   * The stickers the cube starts with. Read when the cube is made, and again
   * whenever it changes to something the cube is not already showing, so a
   * parent that keeps the state and hands it back never makes it jump.
   */
  state?: string;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<KyuubuHandle>;
  colours?: Partial<Record<CubeFace, string>>;
  /**
   * Moves to show on the cube, the way the visual guide shows them: the layer
   * lit and an arrow the way to drag it. Null or left out shows nothing. Shown
   * again whenever it changes, and on a cube made afresh.
   */
  hint?: CubeMove | readonly CubeMove[] | null;
  /** Anything a test or a page wants on the cube's box. */
  [data: `data-${string}`]: string | undefined;
};

/**
 * THE CUBE AS A REACT COMPONENT: a thin wrapper round `CubeView`, which does
 * the work. It fills the box it is given: with no `className` that box is a
 * square as wide as its container, and a `className` must position it
 * (relative or absolute) and give it a size.
 *
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns A React host element that mounts and maintains a CubeView in the browser.
 *
 * @example
 * ```ts
 * import { Kyuubu } from "@johnmorrisdotca/kyuubu/react";
 *
 * import { createElement } from "react";
 * console.log(createElement(Kyuubu, { size: 3, interactive: true }).props.size);
 * ```
 */
export function Kyuubu({
  ref,
  className,
  style,
  size,
  state,
  interactive: interactiveGiven,
  hint = null,
  onTurn,
  onLook,
  ...rest
}: KyuubuProps) {
  const { scale, width } = rest;
  const interactive = interactiveGiven ?? (scale === undefined ? true : CUBE_SCALE_INTERACTIVE[scale]);
  const box = useRef<HTMLDivElement>(null);
  const view = useRef<CubeView | null>(null);
  const handlers = useRef({ onTurn, onLook });
  useEffect(() => {
    handlers.current = { onTurn, onLook };
  }, [onTurn, onLook]);
  const {
    colours,
    plastic,
    theme,
    locale,
    keyboard,
    turnMs,
    animateScramble,
    commitAngle,
    yaw,
    pitch,
    fill,
    label,
    rounded,
  } = rest;
  const hinted = useRef(hint);
  const data = Object.fromEntries(Object.entries(rest).filter(([key]) => key.startsWith("data-")));

  // biome-ignore lint/correctness/useExhaustiveDependencies: Mutable options have their own effects. Colours and theme are compared by value.
  useEffect(() => {
    if (box.current === null) return;
    const made = new CubeView(box.current, {
      size,
      state,
      interactive,
      scale,
      width,
      colours,
      plastic,
      theme,
      locale,
      keyboard,
      turnMs,
      animateScramble,
      commitAngle,
      yaw,
      pitch,
      fill,
      label,
      rounded,
      onTurn: (move, now) => handlers.current.onTurn?.(move, now),
      onLook: (y, p) => handlers.current.onLook?.(y, p),
    });
    view.current = made;
    if (hinted.current !== null) made.showHint(hinted.current);
    return () => {
      made.destroy();
      view.current = null;
    };
  }, [
    size,
    keyboard,
    plastic,
    yaw,
    pitch,
    fill,
    label,
    rounded,
    animateScramble,
    JSON.stringify(colours ?? {}),
    JSON.stringify(theme ?? {}),
  ]);

  const hintKey = JSON.stringify(hint);
  // biome-ignore lint/correctness/useExhaustiveDependencies: Compare the hint's moves by value so an equal array keeps the current hint.
  useEffect(() => {
    hinted.current = hint;
    view.current?.showHint(hint);
  }, [hintKey]);

  useEffect(() => {
    if (locale !== undefined) view.current?.setLocale(locale);
  }, [locale]);

  useEffect(() => {
    if (state !== undefined && view.current !== null && view.current.state !== state) view.current.setState(state);
  }, [state]);

  useEffect(() => {
    view.current?.setScale(scale, width);
  }, [scale, width]);

  useEffect(() => {
    view.current?.setInteractive(interactive);
  }, [interactive]);

  useEffect(() => {
    if (turnMs !== undefined) view.current?.setTurnMs(turnMs);
  }, [turnMs]);

  useImperativeHandle(ref, () => ({
    turn: (move, options) => view.current?.turn(move, options),
    setState: (next) => view.current?.setState(next),
    resetLook: () => view.current?.resetLook(),
    setTheme: (next) => view.current?.setTheme(next),
    state: () => view.current?.state ?? state ?? "",
    showHint: (moves) => view.current?.showHint(moves),
    scramble: (moves, options) => view.current?.scramble(moves, options),
  }));

  // With no class of its own the box is a square as wide as its container; a class says where it sits and how big it is, and is left to.
  const boxStyle: CSSProperties =
    className === undefined ? { position: "relative", width: "100%", aspectRatio: "1 / 1", ...style } : { ...style };
  return <div ref={box} className={className} style={boxStyle} {...data} />;
}

/** The props of `KyuubuMoves`: every option of the list, and the box's `className` and `style`.
 *
 * @example
 * ```ts
 * import type { KyuubuMovesProps } from "@johnmorrisdotca/kyuubu/react";
 *
 *
 * const value: KyuubuMovesProps = { groups: [{ label: "Solve", items: ["R", "R'"] }], current: 0 };
 * console.log(value.current);
 * ```
 */
export type KyuubuMovesProps = MoveListOptions & {
  className?: string;
  style?: CSSProperties;
  ref?: Ref<MoveListHandle>;
};

/**
 * THE MOVES AS A REACT COMPONENT: a thin wrapper round `mountMoveList`. Give
 * it the runs of moves and the one just made, and it marks that one and
 * scrolls it into view; `onPick` hears a press or a key. The runs are drawn
 * again only when what they say changes.
 *
 * @param options - Options for this call; omitted fields retain their documented defaults.
 * @returns A React host element that mounts and maintains the move list in the browser.
 *
 * @example
 * ```ts
 * import { KyuubuMoves } from "@johnmorrisdotca/kyuubu/react";
 *
 * import { createElement } from "react";
 * console.log(createElement(KyuubuMoves, { groups: [{ label: "Solve", items: ["R", "R'"] }], current: 0 }).props.current);
 * ```
 */
export function KyuubuMoves({
  ref,
  className,
  style,
  groups,
  current = null,
  locale,
  label,
  onPick,
}: KyuubuMovesProps) {
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<MoveListHandle | null>(null);
  const handlers = useRef({ onPick });
  useEffect(() => {
    handlers.current = { onPick };
  }, [onPick]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: Changing the label remounts the list. Mutable props have their own effects.
  useEffect(() => {
    if (box.current === null) return;
    const made = mountMoveList(box.current, {
      groups,
      current,
      locale,
      label,
      onPick: (index, group, at) => handlers.current.onPick?.(index, group, at),
    });
    list.current = made;
    return () => {
      made.destroy();
      list.current = null;
    };
  }, [label]);
  const key = JSON.stringify(groups);
  // biome-ignore lint/correctness/useExhaustiveDependencies: Groups are compared by value. The current move updates separately without redrawing groups.
  useEffect(() => {
    list.current?.setGroups(groups, current);
  }, [key]);
  useEffect(() => {
    list.current?.setCurrent(current);
  }, [current]);
  useEffect(() => {
    if (locale !== undefined) list.current?.setLocale(locale);
  }, [locale]);
  useImperativeHandle(ref, () => ({
    get element() {
      return list.current!.element;
    },
    setCurrent: (index) => list.current?.setCurrent(index),
    setGroups: (next, now) => list.current?.setGroups(next, now),
    setLocale: (next) => list.current?.setLocale(next),
    focus: () => list.current?.focus(),
    destroy: () => list.current?.destroy(),
  }));
  return <div ref={box} className={className} style={style} />;
}
