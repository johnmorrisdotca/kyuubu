import { expandTags, findTagged, type TagFilter } from "./catalogue.ts";
import { FAMOUS_SOLVE_DATA } from "./famous.data.ts";
import type { KyuubuTag } from "./tags.ts";

export { type KyuubuTag, tagCounts, TAGS } from "./tags.ts";

/**
 * FAMOUS SOLVES: record-setting solves of the 3×3 that were filmed, written
 * down move by move by the people who study them, and published.
 *
 * Every one here is a fact that can be checked, and is: the scramble and the
 * moves are as their source gives them, and a test plays each and fails if
 * the cube does not end solved. A solve with no published reconstruction, or
 * one that does not play out, is left out, which is why the list is short
 * and has gaps. The times, names, competitions and dates are the World Cube
 * Association's public results; nothing else about anyone is kept. This
 * project is not affiliated with the WCA.
 *
 * It is its own entry of the package (`@johnmorrisdotca/kyuubu/famous`), so a
 * page that does not show it does not carry it. To add one, see
 * CONTRIBUTING.md: a source is asked for, and `pnpm solve:check` plays it.
 */

/** One famous solve.
 *
 * @example
 * ```ts
 * import type { FamousSolve } from "@johnmorrisdotca/kyuubu/famous";
 * import { FAMOUS_SOLVES } from "@johnmorrisdotca/kyuubu/famous";
 *
 * const value: FamousSolve = FAMOUS_SOLVES[0]!;
 * console.log(value.solver);
 * ```
 */
export type FamousSolve = {
  /** A short name for it, fixed for good: the solver and the time. */
  id: string;
  /** The cube's side. */
  size: number;
  /** The official time, in milliseconds. */
  timeMs: number;
  /** Who solved it, as the WCA's results name them. */
  solver: string;
  /** The country they represent. */
  country: string;
  /** The competition. */
  competition: string;
  /** The competition's id at worldcubeassociation.org. */
  competitionId: string;
  /** The competition's first day, as year-month-day. The solve was made on one of its days. */
  from: string;
  /** The competition's last day. */
  to: string;
  /** What it was when it was made. */
  record: "world record" | "tied world record";
  /** The scramble, white on top and green in front. */
  scramble: string;
  /** The solve, a line for each stage as its source sets it out. */
  solution: string;
  /** Who worked the moves out from the film, where the source says. */
  reconstructedBy?: string;
  /** Where the scramble and the moves were published. */
  source: string;
  /** The day the source was last read, as year-month-day. */
  checked: string;
  /** The kind of solve and puzzle, including broader tags. */
  readonly tags: readonly KyuubuTag["id"][];
};

/** The famous solves, the newest record first.
 *
 * @example
 * ```ts
 * import { FAMOUS_SOLVES } from "@johnmorrisdotca/kyuubu/famous";
 *
 * console.log(FAMOUS_SOLVES.slice(0, 3).map((solve) => solve.id));
 * ```
 */
export const FAMOUS_SOLVES: readonly FamousSolve[] = FAMOUS_SOLVE_DATA.map((solve) => ({
  ...solve,
  // Every entry is a timed competition single that set or tied the record for its cube event.
  tags: expandTags(["cube", "speed-solve", "world-record"]),
}));

/** One famous solve by its id, or undefined.
 *
 * @param id - The recorded solve’s id.
 * @returns The matching solve, or undefined when no record has this id.
 *
 * @example
 * ```ts
 * import { FAMOUS_SOLVES, famousSolve } from "@johnmorrisdotca/kyuubu/famous";
 *
 * console.log(famousSolve(FAMOUS_SOLVES[0]!.id)?.solver);
 * ```
 */
export function famousSolve(id: string): FamousSolve | undefined {
  return FAMOUS_SOLVES.find((solve) => solve.id === id);
}

/** Finds famous solves by solver, competition, country, time, cube size or tag.
 *
 * @param text - Search words in any supported language. An empty string matches all solves.
 * @param tag - One tag id or a list of ids, any of which may match.
 * @returns Matching solves, with exact names and codes first and newer records first among ties.
 *
 * @example
 * ```ts
 * import { findFamousSolves } from "@johnmorrisdotca/kyuubu/famous";
 *
 * console.log(findFamousSolves("world-record replay").map(({ id }) => id));
 * ```
 */
export function findFamousSolves(text = "", tag?: TagFilter): FamousSolve[] {
  return findTagged(FAMOUS_SOLVES, text, tag, (solve) => ({
    exact: [solve.id, solve.solver, solve.competition, solve.competitionId],
    other: [
      solve.country,
      `${solve.size}×${solve.size}`,
      (solve.timeMs / 1000).toFixed(2),
      solve.from,
      solve.to,
      solve.record,
    ],
  }));
}
