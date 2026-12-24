// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { embedAddress, isCube, snippet, USUAL } from "../demo/snippets.js";
import { CUBOID_PRESETS } from "../src/cuboid/index.ts";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/cube.tsx"],
      ["vue", "vue/Cube.vue"],
      ["svelte", "svelte/Cube.svelte"],
      ["angular", "angular/cube.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const own = {
      ...USUAL,
      puzzle: "5x5x5",
      theme: "",
      colours: { U: "#ff00aa" },
      plastic: "#222222",
      turnMs: 80,
      animateScramble: false,
      size: 240,
    };
    const code = snippet("module", own);
    for (const part of ["size: 5", 'U: "#ff00aa"', 'plastic: "#222222"', "turnMs: 80", "animateScramble: false"])
      expect(code).toContain(part);
    expect(code).not.toContain("CUBE_THEMES");
    expect(code).toContain("width: 240px; height: 240px");
    expect(embedAddress(own, "")).toBe("embed.html#puzzle=5x5x5&u=ff00aa&plastic=222222&turnms=80&animate=0&lang=en");
  });

  it("makes a cuboid with the cuboid view, for every named shape", () => {
    for (const { dims } of CUBOID_PRESETS) {
      const puzzle = dims.join("x");
      expect(isCube(puzzle), puzzle).toBe(false);
      for (const kind of ["html", "module", "react", "vue", "svelte", "angular"]) {
        const code = snippet(kind, { ...USUAL, puzzle });
        expect(code, `${puzzle} ${kind}`).toContain("CuboidView");
        expect(code, `${puzzle} ${kind}`).toContain(`dims: [${dims.join(", ")}]`);
      }
    }
  });
});
