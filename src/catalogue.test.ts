import { describe, expect, it } from "vitest";
import { CUBOID_PRESETS, TAGS as CUBOID_TAGS, cuboidPreset, findCuboidPresets } from "./cuboid/index.ts";
import { FAMOUS_SOLVES, TAGS as FAMOUS_TAGS, famousSolve, findFamousSolves } from "./famous.ts";
import {
  findSolveAlgorithms,
  type KyuubuTag,
  SOLVE_ALGORITHM_CATALOGUE,
  SOLVE_ALGORITHMS,
  TAGS,
  tagCounts,
} from "./index.ts";

const records = [...FAMOUS_SOLVES, ...CUBOID_PRESETS, ...SOLVE_ALGORITHM_CATALOGUE];
const byId = new Map(TAGS.map((tag) => [tag.id, tag]));

describe("the tag catalogue", () => {
  it("shares one vocabulary across entry points, with names, readings, search terms, and valid parents", () => {
    expect(CUBOID_TAGS).toBe(TAGS);
    expect(FAMOUS_TAGS).toBe(TAGS);
    expect(byId.size).toBe(TAGS.length);
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      for (const language of ["en", "ja", "fr"] as const) {
        expect(tag[language].trim()).not.toBe("");
        expect(tag.search[language].length).toBeGreaterThan(0);
        expect(tag.search[language].every((word) => word.trim() !== "")).toBe(true);
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = byId.get(parent)?.parent) {
        expect(byId.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("covers every record, uses every tag, and includes the parents in sorted, unique assignments", () => {
    expect([...tagCounts(records).keys()].sort()).toEqual([...byId.keys()].sort());
    for (const record of records) {
      expect(record.tags.length).toBeGreaterThan(0);
      expect(record.tags).toEqual([...new Set(record.tags)].sort());
      for (const id of record.tags) {
        const tag = byId.get(id);
        expect(tag).toBeDefined();
        if (tag?.parent !== undefined) expect(record.tags).toContain(tag.parent);
      }
    }
    expect(Object.fromEntries(SOLVE_ALGORITHM_CATALOGUE.map(({ id, notation }) => [id, notation]))).toEqual(
      SOLVE_ALGORITHMS,
    );
  });

  it("finds a record with that tag for every name, reading and synonym", () => {
    for (const { id, en, ja, fr, reading, search } of TAGS) {
      for (const term of [id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr]) {
        const found = [...findFamousSolves(term), ...findCuboidPresets(term), ...findSolveAlgorithms(term)];
        expect(
          found.some(({ tags }) => tags.includes(id)),
          term,
        ).toBe(true);
      }
    }
  });
});

describe("the catalogue finders", () => {
  const keys = (presets: typeof CUBOID_PRESETS) => presets.map(({ key }) => key);

  it("finds records by kind, including queries about shape and legal turns", () => {
    expect(findFamousSolves("  WORLD-record replay ")).toEqual(FAMOUS_SOLVES);
    expect(keys(findCuboidPresets("half-turn-only cuboid"))).toEqual(["brick", "floppy", "block"]);
    expect(keys(findCuboidPresets("半回転だけ"))).toEqual(["brick", "floppy", "block"]);
    expect(keys(findCuboidPresets("薄型立方体パズル"))).toEqual(["brick", "floppy", "domino"]);
    expect(keys(findCuboidPresets("うすがたりっぽうたいぱずる"))).toEqual(["brick", "floppy", "domino"]);
    expect(keys(findCuboidPresets("cubOIde PLAT"))).toEqual(["brick", "floppy", "domino"]);
    expect(keys(findCuboidPresets("no square faces"))).toEqual(["brick", "block"]);
  });

  it("ranks exact names first and supports exact ids, rotated dimensions and notation", () => {
    expect(keys(findCuboidPresets("Tower"))).toEqual(["tower", "pillar", "tall-pillar"]);
    expect(findCuboidPresets("３ ｘ ２ ｘ 3")).toEqual([cuboidPreset("domino")]);
    expect(findCuboidPresets("1x3x3 flat cuboid")).toEqual([cuboidPreset("floppy")]);
    expect(findFamousSolves("PARK-3.13")).toEqual([famousSolve("park-3.13")]);
    expect(findFamousSolves("park world-record replay")).toEqual([famousSolve("park-3.13")]);
    expect(findFamousSolves("Gdansk")[0]).toBe(famousSolve("zajder-2.76"));
    expect(findSolveAlgorithms("algorithm sune").map(({ id }) => id)).toEqual(["sune"]);
    expect(findSolveAlgorithms(SOLVE_ALGORITHMS.sune)[0]?.id).toBe("sune");
  });

  it("combines any-of tag selectors with text and counts filtered records once per tag", () => {
    const found = findCuboidPresets("thin cuboid", ["tower", "half-turn-only"]);
    expect(keys(found)).toEqual(["brick", "floppy"]);
    expect(tagCounts(found).get("cuboid")).toBe(2);
    expect(tagCounts(found).get("flat-cuboid")).toBe(2);
    expect(tagCounts(found).has("tower")).toBe(false);
    expect(findCuboidPresets("tower", "half-turn-only")).toEqual([]);
    expect(findCuboidPresets("", [])).toEqual([]);
    const tags: readonly KyuubuTag["id"][] = ["cuboid", "cuboid"];
    expect(tagCounts([{ tags }]).get("cuboid")).toBe(1);
  });

  it("returns all records for blank text and no records for an unknown word", () => {
    expect(findFamousSolves(" ")).toEqual(FAMOUS_SOLVES);
    expect(findCuboidPresets()).toEqual(CUBOID_PRESETS);
    expect(findSolveAlgorithms()).toEqual(SOLVE_ALGORITHM_CATALOGUE);
    for (const find of [findFamousSolves, findCuboidPresets, findSolveAlgorithms]) {
      expect(find("quazblorpt")).toEqual([]);
      expect(find("!? ")).toEqual([]);
    }
  });
});
