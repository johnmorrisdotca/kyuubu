import { expandTags, findTagged, type TagFilter } from "../catalogue.ts";
import type { KyuubuTag } from "../tags.ts";
import type { KyuubuLanguage } from "../words.ts";
import { type CuboidDims, cuboidName, legalTurns, parseCuboidDims } from "./model.ts";

/**
 * THE NAMED CUBOIDS: the shapes people know, each with a name, the way it is
 * best seen, and a line on what makes it different. The name is the package's
 * own for the plainer shapes; the shapes themselves are nobody's. Any `a × b ×
 * c` from 1 to 7 is a cuboid whether or not it has a name here.
 *
 * `dims` is as the puzzle is first drawn (flat shapes face the reader, tall
 * ones stand); `label` is its sides in order, so `3×3×2` and `2×3×3` are one
 * shape and are listed once.
 *
 * @example
 * ```ts
 * import type { CuboidPreset } from "@johnmorrisdotca/kyuubu/cuboid";
 * import { CUBOID_PRESETS } from "@johnmorrisdotca/kyuubu/cuboid";
 *
 * const value: CuboidPreset = CUBOID_PRESETS[0]!;
 * console.log(value.dims);
 * ```
 */
export type CuboidPreset = {
  /** A kebab-case key: `floppy`, `tall-pillar`. */
  key: string;
  /** Its sides, smallest first: `2×3×3`. */
  label: string;
  /** How it is first drawn: width, height and depth. */
  dims: CuboidDims;
  /** Its name, and what is special about it, in each language. */
  name: Readonly<Record<KyuubuLanguage, string>>;
  says: Readonly<Record<KyuubuLanguage, string>>;
  /** The shape and its turn restrictions, including broader tags. */
  readonly tags: readonly KyuubuTag["id"][];
};

const presets: readonly Omit<CuboidPreset, "tags">[] = [
  {
    key: "brick",
    label: "1×2×3",
    dims: [3, 2, 1],
    name: { en: "Brick", ja: "レンガ", fr: "Brique" },
    says: {
      en: "The smallest with a name: five turns, all half turns, and 192 states in all.",
      ja: "名前のある中で最小です。回し方は5つ、すべて半回転で、状態は全部で192通りです。",
      fr: "Le plus petit qui a un nom\u00a0: cinq mouvements, tous des demi-tours, et 192 états en tout.",
    },
  },
  {
    key: "floppy",
    label: "1×3×3",
    dims: [3, 3, 1],
    name: { en: "Floppy", ja: "フロッピー", fr: "Floppy" },
    says: {
      en: "A flat 3×3 one cubie thick: half turns only, 768 states (192 if only the outer slices turn).",
      ja: "厚さ1の平たい3×3です。半回転だけで、状態は768通りです（外側の層だけ回すなら192通り）。",
      fr: "Un 3×3 plat, épais d'une seule pièce\u00a0: des demi-tours seulement, 768 états (192 si seules les tranches extérieures tournent).",
    },
  },
  {
    key: "tower",
    label: "2×2×3",
    dims: [2, 3, 2],
    name: { en: "Tower", ja: "タワー", fr: "Tour" },
    says: {
      en: "A 2×2 with a layer added: the three layers turn a quarter, the sides only a half.",
      ja: "2×2に層をひとつ足した形です。3つの層は1/4回転でき、側面は半回転だけです。",
      fr: "Un 2×2 auquel on ajoute une couche\u00a0: les trois couches font des quarts de tour, les côtés seulement des demi-tours.",
    },
  },
  {
    key: "domino",
    label: "2×3×3",
    dims: [3, 2, 3],
    name: { en: "Domino", ja: "ドミノ", fr: "Domino" },
    says: {
      en: "A 3×3 cut in half: the two 3×3 slices turn a quarter, the sides only a half.",
      ja: "3×3を半分にした形です。2つの3×3の層は1/4回転でき、側面は半回転だけです。",
      fr: "Un 3×3 coupé en deux\u00a0: les deux tranches 3×3 font des quarts de tour, les côtés seulement des demi-tours.",
    },
  },
  {
    key: "block",
    label: "2×3×4",
    dims: [2, 4, 3],
    name: { en: "Block", ja: "ブロック", fr: "Bloc" },
    says: {
      en: "No slice is square, so every turn of it is a half turn.",
      ja: "どの層も正方形ではないので、すべての回転が半回転です。",
      fr: "Aucune tranche n'est carrée, alors chacun de ses mouvements est un demi-tour.",
    },
  },
  {
    key: "pillar",
    label: "3×3×4",
    dims: [3, 4, 3],
    name: { en: "Pillar", ja: "ピラー", fr: "Pilier" },
    says: {
      en: "A 3×3 with a fourth layer: the four layers turn a quarter, the long sides only a half.",
      ja: "3×3に4つ目の層を足した形です。4つの層は1/4回転でき、長い側面は半回転だけです。",
      fr: "Un 3×3 avec une quatrième couche\u00a0: les quatre couches font des quarts de tour, les longs côtés seulement des demi-tours.",
    },
  },
  {
    key: "tall-pillar",
    label: "3×3×5",
    dims: [3, 5, 3],
    name: { en: "Tall pillar", ja: "トールピラー", fr: "Grand pilier" },
    says: {
      en: "The pillar with a fifth layer, and the biggest of the named shapes.",
      ja: "ピラーに5つ目の層を足した形で、名前のある中で最大です。",
      fr: "Le pilier avec une cinquième couche, et le plus grand des cuboïdes qui ont un nom.",
    },
  },
];

function presetTags(dims: CuboidDims): readonly KyuubuTag["id"][] {
  const [short, middle, long] = [...dims].sort((a, b) => a - b);
  const tags: KyuubuTag["id"][] = ["cuboid"];
  if (short === 1 || (short < middle && middle === long)) tags.push("flat-cuboid");
  if (short === middle && middle < long) tags.push("tower");
  if (short < middle && middle < long) tags.push("rectangular");
  // A one-cubie-deep axis has no legal layers, even if the face across it is square.
  if (([0, 1, 2] as const).every((axis) => !legalTurns(dims, axis, 0).includes(1))) tags.push("half-turn-only");
  return expandTags(tags);
}

/** The named cuboids, smallest first.
 *
 * @example
 * ```ts
 * import { CUBOID_PRESETS } from "@johnmorrisdotca/kyuubu/cuboid";
 *
 * console.log(CUBOID_PRESETS.map((preset) => preset.key));
 * ```
 */
export const CUBOID_PRESETS: readonly CuboidPreset[] = presets.map((preset) => ({
  ...preset,
  tags: presetTags(preset.dims),
}));

/** The named cuboid with this key, or undefined.
 *
 * @param key - The pressed key, or the cuboid preset key for a lookup.
 * @returns The matching preset, or undefined when the key is unknown.
 *
 * @example
 * ```ts
 * import { CUBOID_PRESETS, cuboidPreset } from "@johnmorrisdotca/kyuubu/cuboid";
 *
 * const dims = [2, 3, 3] as const;
 * console.log(cuboidPreset(CUBOID_PRESETS[0]!.key)?.dims);
 * ```
 */
export function cuboidPreset(key: string): CuboidPreset | undefined {
  return CUBOID_PRESETS.find((preset) => preset.key === key);
}

/** Finds named cuboids by name, dimensions, description or tag.
 *
 * @param text - Search words in any supported language, or three dimensions in any order. An empty string matches all presets.
 * @param tag - One tag id or a list of ids, any of which may match.
 * @returns Matching presets, with exact names and dimensions first and smaller presets first among ties.
 *
 * @example
 * ```ts
 * import { findCuboidPresets } from "@johnmorrisdotca/kyuubu/cuboid";
 *
 * console.log(findCuboidPresets("half-turn-only cuboid").map(({ key }) => key));
 * ```
 */
export function findCuboidPresets(text = "", tag?: TagFilter): CuboidPreset[] {
  const dims = parseCuboidDims(text.normalize("NFKC"));
  const query = dims === null ? text : [...dims].sort((a, b) => a - b).join("×");
  return findTagged(CUBOID_PRESETS, query, tag, (preset) => ({
    exact: [preset.key, preset.label, cuboidName(preset.dims), ...Object.values(preset.name)],
    other: Object.values(preset.says),
  }));
}
