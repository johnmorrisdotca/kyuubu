import { describe, expect, it } from "vitest";

import {
  algorithmName,
  fill,
  languageOf,
  SOLVE_ALGORITHMS,
  type SolveAlgorithm,
  type SolveStage,
  STRINGS,
  stageName,
  stageSays,
  WORDS,
} from "../src/index.ts";

const STAGES: SolveStage[] = [
  "hold",
  "whiteCross",
  "whiteCorners",
  "whiteLayer",
  "middleLayer",
  "yellowCross",
  "yellowFace",
  "yellowCorners",
  "yellowEdges",
];

describe("the package's words", () => {
  it("has a Japanese and a French line for every English one, and keeps every place to fill in", () => {
    const places = (text: string) => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((found) => found[1]))].sort();
    for (const language of ["ja", "fr"] as const) {
      expect(Object.keys(STRINGS[language]), language).toEqual(Object.keys(STRINGS.en));
      for (const key of Object.keys(STRINGS.en) as (keyof typeof STRINGS.en)[]) {
        expect(places(STRINGS[language][key]), `${language}.${key}`).toEqual(places(STRINGS.en[key]));
        expect(STRINGS[language][key].trim(), `${language}.${key}`).not.toBe("");
      }
    }
  });

  it("is the cube's words and the command line's, together", () => {
    for (const language of ["en", "ja", "fr"] as const) {
      expect(STRINGS[language]).toMatchObject(WORDS[language]);
      expect(
        Object.keys(STRINGS[language])
          .filter((key) => !(key in WORDS[language]))
          .every((key) => key.startsWith("cli")),
      ).toBe(true);
    }
  });

  it("names every step of the solve and says what it is for, in every language", () => {
    for (const stage of STAGES) {
      for (const language of ["en", "ja", "fr"] as const) {
        expect(stageName(stage, language), stage).toEqual(expect.any(String));
        expect(stageSays(stage, language).length, stage).toBeGreaterThan(5);
      }
    }
    expect(stageName("whiteCross")).toBe("White cross");
    expect(stageName("whiteCross", "ja")).toBe("白のクロス");
    expect(stageName("whiteCross", "fr")).toBe("Croix blanche");
    expect(stageSays("yellowCross")).toBe("Make a yellow cross on the top.");
  });

  it("names every algorithm, in every language", () => {
    for (const name of Object.keys(SOLVE_ALGORITHMS) as SolveAlgorithm[]) {
      expect(algorithmName(name), name).toEqual(expect.any(String));
      expect(algorithmName(name, "ja"), name).toEqual(expect.any(String));
      expect(algorithmName(name, "fr"), name).toEqual(expect.any(String));
    }
    expect(algorithmName("sune")).toBe("Sune");
  });

  it("fills the braces it is given and leaves the rest", () => {
    expect(fill(WORDS.en.cubeLabel, { n: 3 })).toBe("A 3×3 cube");
    expect(fill(WORDS.ja.cubeLabel, { n: 4 })).toBe("4×4のキューブ");
    expect(fill(WORDS.fr.cubeLabel, { n: 2 })).toBe("Un cube 2×2");
    expect(fill("{a} and {b}", { a: 1 })).toBe("1 and {b}");
  });

  it("reads a language tag", () => {
    expect([
      languageOf("ja"),
      languageOf("ja-JP"),
      languageOf("JA_jp.UTF-8"),
      languageOf("en-GB"),
      languageOf("fr"),
      languageOf("fr-CA"),
      languageOf("FR_ca.UTF-8"),
      languageOf("de"),
      languageOf(""),
      languageOf(null),
      languageOf(undefined),
    ]).toEqual(["ja", "ja", "ja", "en", "fr", "fr", "fr", "en", "en", "en", "en"]);
  });
});
