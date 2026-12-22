import type { KyuubuLanguage } from "./words.ts";

type TagDefinition = Readonly<
  Record<KyuubuLanguage, string> & {
    id: string;
    reading: string;
    parent?: string;
    search: Readonly<Record<KyuubuLanguage, readonly string[]>>;
  }
>;

const definitions = [
  {
    id: "replay",
    en: "Replay",
    ja: "リプレイ",
    fr: "Relecture",
    reading: "りぷれい",
    search: { en: ["replays", "playback"], ja: ["再生", "さいせい"], fr: ["relectures", "rejouer"] },
  },
  {
    id: "competition-solve",
    en: "Competition solve",
    ja: "大会でのソルブ",
    fr: "Résolution en compétition",
    reading: "たいかいでのそるぶ",
    parent: "replay",
    search: {
      en: ["competition solves", "official solve"],
      ja: ["大会記録", "たいかいきろく"],
      fr: ["résolution officielle"],
    },
  },
  {
    id: "world-record",
    en: "World record",
    ja: "世界記録",
    fr: "Record du monde",
    reading: "せかいきろく",
    parent: "competition-solve",
    search: {
      en: ["world records", "wr"],
      ja: ["世界記録タイ", "せかいきろくたい"],
      fr: ["records du monde", "record mondial"],
    },
  },
  {
    id: "speed-solve",
    en: "Speed solve",
    ja: "スピードソルブ",
    fr: "Résolution de vitesse",
    reading: "すぴーどそるぶ",
    parent: "replay",
    search: {
      en: ["speed solves", "speedcubing"],
      ja: ["早解き", "はやとき"],
      fr: ["résolution rapide", "speedcubing"],
    },
  },
  {
    id: "algorithm",
    en: "Algorithm",
    ja: "手順",
    fr: "Algorithme",
    reading: "てじゅん",
    search: {
      en: ["algorithms", "move sequence"],
      ja: ["回し方", "まわしかた"],
      fr: ["algorithmes", "suite de mouvements"],
    },
  },
  {
    id: "cube",
    en: "Cube",
    ja: "キューブ",
    fr: "Cube",
    reading: "きゅーぶ",
    search: {
      en: ["cubes", "cubic puzzle"],
      ja: ["立方体", "りっぽうたい", "kyuubu"],
      fr: ["cubes", "puzzle cubique"],
    },
  },
  {
    id: "cuboid",
    en: "Cuboid",
    ja: "直方体パズル",
    fr: "Cuboïde",
    reading: "ちょくほうたいぱずる",
    search: { en: ["cuboids", "box-shaped puzzle"], ja: ["直方体", "ちょくほうたい"], fr: ["cuboïdes", "pavé droit"] },
  },
  {
    id: "flat-cuboid",
    en: "Flat cuboid",
    ja: "平たい直方体パズル",
    fr: "Cuboïde plat",
    reading: "ひらたいちょくほうたいぱずる",
    parent: "cuboid",
    search: {
      en: ["flat cuboids", "thin cuboid"],
      ja: ["薄型立方体パズル", "うすがたりっぽうたいぱずる", "薄いパズル"],
      fr: ["cuboïdes plats", "cuboïde mince"],
    },
  },
  {
    id: "tower",
    en: "Tower",
    ja: "タワー型",
    fr: "Tour",
    reading: "たわーがた",
    parent: "cuboid",
    search: {
      en: ["towers", "tall cuboid"],
      ja: ["細長いパズル", "ほそながいぱずる"],
      fr: ["tours", "cuboïde allongé"],
    },
  },
  {
    id: "half-turn-only",
    en: "Half turns only",
    ja: "半回転だけ",
    fr: "Demi-tours seulement",
    reading: "はんかいてんだけ",
    parent: "cuboid",
    search: {
      en: ["half turn only", "half-turn-only", "180 degree turns only"],
      ja: ["半回転のみ", "はんかいてんのみ"],
      fr: ["demi-tour uniquement", "demi-tours uniquement"],
    },
  },
  {
    id: "rectangular",
    en: "Rectangular cuboid",
    ja: "正方形の面がない直方体",
    fr: "Cuboïde sans face carrée",
    reading: "せいほうけいのめんがないちょくほうたい",
    parent: "cuboid",
    search: {
      en: ["rectangular cuboids", "no square faces"],
      ja: ["三辺の長さが違う"],
      fr: ["trois côtés de longueurs différentes"],
    },
  },
] as const satisfies readonly TagDefinition[];

/** One catalogue tag, with names, a Japanese reading and search words in the package's languages.
 *
 * @example
 * ```ts
 * import { TAGS, type KyuubuTag } from "@johnmorrisdotca/kyuubu";
 *
 * const tag: KyuubuTag | undefined = TAGS.find(({ id }) => id === "flat-cuboid");
 * console.log(tag?.fr);
 * ```
 */
export type KyuubuTag = TagDefinition & {
  readonly id: (typeof definitions)[number]["id"];
  readonly parent?: (typeof definitions)[number]["id"];
};

/** The shared vocabulary for recorded solves, named cuboids and solve algorithms.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/kyuubu";
 *
 * console.log(TAGS.map(({ id, en }) => [id, en]));
 * ```
 */
export const TAGS: readonly KyuubuTag[] = definitions;

/** Counts the records with each tag they carry, including broader tags.
 *
 * @param records - The catalogue records to count, such as the results of a finder.
 * @returns A map of tag ids to matching record counts.
 *
 * @example
 * ```ts
 * import { tagCounts } from "@johnmorrisdotca/kyuubu";
 * import { findCuboidPresets } from "@johnmorrisdotca/kyuubu/cuboid";
 *
 * console.log(tagCounts(findCuboidPresets("half-turn-only")).get("cuboid"));
 * ```
 */
export function tagCounts(
  records: readonly { tags: readonly KyuubuTag["id"][] }[],
): ReadonlyMap<KyuubuTag["id"], number> {
  const counts = new Map<KyuubuTag["id"], number>();
  for (const { tags } of records) {
    for (const id of new Set(tags)) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
}
