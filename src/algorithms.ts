import { expandTags, findTagged, type TagFilter } from "./catalogue.ts";
import { SOLVE_ALGORITHMS, type SolveAlgorithm } from "./solve-types.ts";
import type { KyuubuTag } from "./tags.ts";
import { algorithmName, type KyuubuLanguage } from "./words.ts";

/** A named sequence from the layer-by-layer cube method, with its display names and tags.
 *
 * @example
 * ```ts
 * import { SOLVE_ALGORITHM_CATALOGUE, type SolveAlgorithmEntry } from "@johnmorrisdotca/kyuubu";
 *
 * const entry: SolveAlgorithmEntry | undefined = SOLVE_ALGORITHM_CATALOGUE.find(({ id }) => id === "sune");
 * console.log(entry?.notation);
 * ```
 */
export type SolveAlgorithmEntry = {
  readonly id: SolveAlgorithm;
  readonly notation: string;
  readonly name: Readonly<Record<KyuubuLanguage, string>>;
  readonly tags: readonly KyuubuTag["id"][];
};

/** The named algorithms in the order of the beginner's method table.
 *
 * @example
 * ```ts
 * import { SOLVE_ALGORITHM_CATALOGUE } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(SOLVE_ALGORITHM_CATALOGUE.map(({ name }) => name.en));
 * ```
 */
export const SOLVE_ALGORITHM_CATALOGUE: readonly SolveAlgorithmEntry[] = (
  Object.keys(SOLVE_ALGORITHMS) as SolveAlgorithm[]
).map((id) => ({
  id,
  notation: SOLVE_ALGORITHMS[id],
  name: { en: algorithmName(id, "en"), ja: algorithmName(id, "ja"), fr: algorithmName(id, "fr") },
  tags: expandTags(["algorithm", "cube"]),
}));

/** Finds the beginner's named cube algorithms by name, notation or tag.
 *
 * @param text - Search words in any supported language, or a sequence in move notation. An empty string matches all entries.
 * @param tag - One tag id or a list of ids, any of which may match.
 * @returns Matching algorithms, with exact names and notation first and table order among ties.
 *
 * @example
 * ```ts
 * import { findSolveAlgorithms } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(findSolveAlgorithms("algorithm sune").map(({ notation }) => notation));
 * ```
 */
export function findSolveAlgorithms(text = "", tag?: TagFilter): SolveAlgorithmEntry[] {
  return findTagged(SOLVE_ALGORITHM_CATALOGUE, text, tag, (entry) => ({
    exact: [entry.id, entry.notation, ...Object.values(entry.name)],
  }));
}
