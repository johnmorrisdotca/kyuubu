// The code a page shows for a cube, written from the choices made on the page and never typed beside them.
// One spec in, one piece of code out, and the cube beside the code is made from the same spec, so what is
// read is what is shown, and what is copied is what is read.

const quote = (text) => JSON.stringify(text);
/** An object literal, on one line while it fits, then one entry to a line. */
const literal = (entries, indent = "") => {
  const one = `{ ${entries.join(", ")} }`;
  if (one.length + indent.length <= 80) return one;
  return `{\n${entries.map((entry) => `${indent}  ${entry},`).join("\n")}\n${indent}}`;
};

/** The look of a cube, as the spec has it: a theme by its name, or colours of its own. */
const looks = (spec) =>
  spec.theme
    ? { theme: spec.theme }
    : { colours: spec.colours ?? {}, ...(spec.plastic === undefined ? {} : { plastic: spec.plastic }) };

/**
 * What a cube made by `new CubeView(element, options)` is given, from the spec: the live options, for the cube beside the
 * code. `themes` is the package's `CUBE_THEMES`.
 */
export function viewOptions(spec, themes) {
  const { theme, colours, plastic } = looks(spec);
  return {
    size: spec.size,
    ...(theme === undefined ? { colours, ...(plastic === undefined ? {} : { plastic }) } : { theme: themes[theme] }),
    ...(spec.turnMs === undefined || spec.turnMs === 160 ? {} : { turnMs: spec.turnMs }),
    ...(spec.animateScramble === false ? { animateScramble: false } : {}),
  };
}

/** The ES module code that makes the cube the spec says. */
export function viewCode(spec) {
  const { theme, colours, plastic } = looks(spec);
  const entries = [`size: ${spec.size}`];
  if (theme !== undefined) entries.push(`theme: CUBE_THEMES.${theme}`);
  else {
    entries.push(
      `colours: ${literal(
        Object.entries(colours).map(([face, value]) => `${face}: ${quote(value)}`),
        "  ",
      )}`,
    );
    if (plastic !== undefined) entries.push(`plastic: ${quote(plastic)}`);
  }
  if (spec.turnMs !== undefined && spec.turnMs !== 160) entries.push(`turnMs: ${spec.turnMs}`);
  if (spec.animateScramble === false) entries.push("animateScramble: false");
  const names = theme === undefined ? "CubeView" : "CubeView, CUBE_THEMES";
  return `import { ${names} } from "@johnmorrisdotca/kyuubu";\n\nnew CubeView(document.getElementById("cube"), ${literal(entries)});`;
}

/** The attributes of a `<kyuubu-scramble>` for the spec, in the order they are written. */
export function scrambleAttributes(spec) {
  return [
    ["size", String(spec.size)],
    ["pace", spec.pace],
    ["scale", spec.scale],
    ...(spec.theme ? [["theme", spec.theme]] : []),
  ];
}

/** The side of a cube at each scale, in pixels, as the package draws it. */
export const SCALE_PX = { small: 72, medium: 160, large: 300 };

/** The tag, and the script that defines it, for the spec. */
export function scrambleTag(spec) {
  const attributes = scrambleAttributes(spec)
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("");
  return `<script type="module" src="https://unpkg.com/@johnmorrisdotca/kyuubu/dist/element-define.js"></script>\n<kyuubu-scramble${attributes}></kyuubu-scramble>`;
}

/** The address of the embed page for the spec, relative to the page, and the frame's side in pixels. */
export function scrambleFrame(spec) {
  const hash = scrambleAttributes(spec)
    .map(([name, value]) => `${name}=${encodeURIComponent(value)}`)
    .join("&");
  return { path: `embed-scramble.html#${hash}`, side: SCALE_PX[spec.scale] };
}

/** The iframe for the spec, on the published demo. */
export function scrambleIframe(spec) {
  const { path, side } = scrambleFrame(spec);
  const src = `https://johnmorrisdotca.github.io/kyuubu/${path}`.replaceAll("&", "&amp;");
  return `<iframe src="${src}" title="A cube that keeps turning" width="${side}" height="${side}" style="border:0;max-width:100%"></iframe>`;
}

// The code of "Put it in your page" for a puzzle turned by hand, a cube or a cuboid, one text for each way a page
// is made. The files in examples/ hold the same text at the usual choices.
const PACKAGE = "@johnmorrisdotca/kyuubu";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyuubu@1/dist/";
const SITE = "https://johnmorrisdotca.github.io/kyuubu/";

/** The choices a reader starts from. `puzzle` is the three sides, `3x3x3`. */
export const USUAL = { puzzle: "3x3x3", theme: "paper", turnMs: 160, animateScramble: true, size: 320, lang: "en" };

/** The three sides of a puzzle, from its id. */
export const sidesOf = (puzzle) => String(puzzle).split("x").map(Number);
/** Whether the three sides are a cube the cube engine draws, from 2×2 to 7×7. */
export const isCube = (puzzle) => {
  const [a, b, c] = sidesOf(puzzle);
  return a === b && b === c && a >= 2;
};

/** The options of the view, each as it stands in code. */
function optionsOf({ puzzle, theme, colours, plastic, turnMs, animateScramble }) {
  const cube = isCube(puzzle);
  const sides = sidesOf(puzzle);
  const entries = [cube ? `size: ${sides[0]}` : `dims: [${sides.join(", ")}]`];
  if (theme) entries.push(`theme: CUBE_THEMES.${theme}`);
  else {
    const own = Object.entries(colours ?? {}).map(([face, value]) => `${face}: ${quote(value)}`);
    entries.push(`colours: ${literal(own, "  ")}`);
    if (plastic !== undefined) entries.push(`plastic: ${quote(plastic)}`);
  }
  if (turnMs !== undefined && turnMs !== 160) entries.push(`turnMs: ${turnMs}`);
  if (cube && animateScramble === false) entries.push("animateScramble: false");
  return entries;
}

/** The names to import, and where from; `at` turns a package path into the address written. */
function importsOf(choice, at, view = true) {
  const themes = choice.theme ? ["CUBE_THEMES"] : [];
  const root = (names) => (names.length > 0 ? [`import { ${names.join(", ")} } from "${at("")}";`] : []);
  if (isCube(choice.puzzle)) return root([...themes, ...(view ? ["CubeView"] : [])]);
  return [...root(themes), ...(view ? [`import { CuboidView } from "${at("/cuboid/draw")}";`] : [])];
}

const fromPackage = (path) => `${PACKAGE}${path}`;
const fromCdn = (path) => `${CDN}${path === "" ? "index.js" : `${path.slice(1)}.js`}`;
const boxStyle = (size) => `width: ${size}px; height: ${size}px; position: relative`;
const indent = (lines, by) => lines.join("\n").replaceAll(/^(?=.)/gm, by);

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress(choice, base = SITE) {
  const query = [`puzzle=${choice.puzzle}`];
  if (choice.theme) query.push(`theme=${choice.theme}`);
  else {
    for (const [face, value] of Object.entries(choice.colours ?? {}))
      query.push(`${face.toLowerCase()}=${value.slice(1)}`);
    if (choice.plastic !== undefined) query.push(`plastic=${choice.plastic.slice(1)}`);
  }
  if (choice.turnMs !== undefined && choice.turnMs !== 160) query.push(`turnms=${choice.turnMs}`);
  if (choice.animateScramble === false) query.push("animate=0");
  query.push(`lang=${choice.lang}`);
  return `${base}embed.html#${query.join("&")}`;
}

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { puzzle, size } = choice;
  const cube = isCube(puzzle);
  const View = cube ? "CubeView" : "CuboidView";
  const entries = optionsOf(choice);
  const made = (target, by = "") => `new ${View}(${target}, ${literal(entries, by)})`;
  const div = `<div id="cube" style="${boxStyle(size)}"></div>`;

  if (kind === "html")
    return `${div}\n<script type="module">\n${indent(importsOf(choice, fromCdn), "  ")}\n\n  ${made('document.getElementById("cube")', "  ")};\n</script>`;
  if (kind === "module")
    return `${importsOf(choice, fromPackage).join("\n")}\n\n// ${div}\n${made('document.getElementById("cube")')};`;
  if (kind === "react") {
    if (cube) {
      const props = entries.map((entry) => {
        const at = entry.indexOf(": ");
        const [name, value] = [entry.slice(0, at), entry.slice(at + 2)];
        return `${name}={${value}}`;
      });
      const all = [...props, `style={{ width: ${size} }}`];
      const line = `<Kyuubu ${all.join(" ")} />`;
      const body = line.length > 90 ? `(\n    <Kyuubu\n${indent(all, "      ")}\n    />\n  )` : line;
      const themes = importsOf(choice, fromPackage, false);
      return `${themes.map((one) => `${one}\n`).join("")}import { Kyuubu } from "${PACKAGE}/react";\n\nexport function Cube() {\n  return ${body};\n}`;
    }
    return `import { useEffect, useRef } from "react";\n${importsOf(choice, fromPackage).join("\n")}\n\nexport function Cube() {\n  const box = useRef<HTMLDivElement>(null);\n  useEffect(() => {\n    if (box.current === null) return;\n    const view = ${made("box.current", "    ")};\n    return () => view.destroy();\n  }, []);\n  return <div ref={box} style={{ width: ${size}, height: ${size}, position: "relative" }} />;\n}`;
  }
  if (kind === "vue")
    return `<script setup lang="ts">\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${importsOf(choice, fromPackage).join("\n")}\n\nconst box = ref<HTMLElement>();\nlet view: ${View} | undefined;\nonMounted(() => {\n  view = ${made("box.value!", "  ")};\n});\nonBeforeUnmount(() => view?.destroy());\n</script>\n\n<template>\n  <div ref="box" style="${boxStyle(size)}"></div>\n</template>`;
  if (kind === "svelte")
    return `<script lang="ts">\n  import { onMount } from "svelte";\n${indent(importsOf(choice, fromPackage), "  ")}\n\n  let box: HTMLElement;\n  onMount(() => {\n    const view = ${made("box", "    ")};\n    return () => view.destroy();\n  });\n</script>\n\n<div bind:this={box} style="${boxStyle(size)}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";\n${importsOf(choice, fromPackage).join("\n")}\n\n@Component({\n  selector: "app-cube",\n  template: \`<div #box style="${boxStyle(size)}"></div>\`,\n})\nexport class CubeComponent implements OnDestroy {\n  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;\n  private view?: ${View};\n  constructor() {\n    afterNextRender(() => {\n      this.view = ${made("this.box.nativeElement", "      ")};\n    });\n  }\n  ngOnDestroy() {\n    this.view?.destroy();\n  }\n}`;
  const src = embedAddress(choice, base).replaceAll("&", "&amp;");
  return `<iframe\n  src="${src}"\n  title="Kyuubu: ${sidesOf(puzzle).join("×")}"\n  width="${size}"\n  height="${size + 40}"\n  loading="lazy"\n  style="border: 0; max-width: 100%"\n></iframe>`;
}
