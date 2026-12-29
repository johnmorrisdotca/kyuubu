// Package-specific view and player calls; the shared builder owns controls, attributes, tabs and URLs.

import { familyEmbedBuilder } from "@johnmorrisdotca/kazoku-ui/family-template";
import { parseCuboidDims } from "../dist/cuboid/index.js";
import { CUBE_OPTION_GROUPS, CUBE_OPTIONS, CUBE_OPTIONS_LEFT_OUT, VERSION } from "../dist/index.js";
export const PACKAGE = "@johnmorrisdotca/kyuubu";
export const SITE = "https://johnmorrisdotca.github.io/kyuubu/";
export const MAKERS = {
  view: {
    names: "view",
    required: ["size"],
    description: "makerViewSays",
    formats: ["module", "react", "vue", "svelte", "angular"],
  },
  cuboid: {
    names: "cuboid",
    element: "cuboid",
    tag: "kyuubu-cuboid-view",
    embed: "cuboid-embed.html",
    parameters: "hash",
    required: ["dims"],
    width: 360,
    height: 410,
    description: "makerCuboidSays",
    formats: ["module", "element", "iframe", "react", "vue", "svelte", "angular", "html", "url"],
  },
  player: {
    names: "player",
    element: "cube",
    tag: "kyuubu-cube",
    embed: "embed.html",
    parameters: "hash",
    required: ["scramble", "solution"],
    width: 360,
    height: 600,
    description: "makerPlayerSays",
    formats: ["element", "module", "iframe", "react", "vue", "svelte", "angular", "html", "url"],
  },
  turning: {
    names: "turning",
    element: "turning",
    tag: "kyuubu-scramble",
    embed: "embed-scramble.html",
    parameters: "hash",
    width: (settings) =>
      Number.isFinite(Number(settings.width)) && Number(settings.width) > 0
        ? Number(settings.width)
        : ({ small: 72, medium: 160, large: 300 }[settings.scale] ?? 300),
    description: "makerTurningSays",
    formats: ["element", "module", "iframe", "react", "vue", "svelte", "angular", "html", "url"],
  },
};

const quote = (text) => JSON.stringify(String(text)).replaceAll("<", "\\u003c");
const plain = (value) => (typeof value === "string" ? quote(value) : String(value));
/** `theme: CUBE_THEMES.paper`, `colours: { U: "#fff" }` and the rest, as the lines of an options object. */
function objectLines(entries, dims) {
  const colours = entries.filter((entry) => entry.name.startsWith("colours."));
  const others = entries.filter((entry) => !entry.name.startsWith("colours."));
  const lines = others.map((entry) => {
    if (entry.name === "dims" && dims) return `dims: [${dims.join(", ")}]`;
    if (entry.name === "theme") return `theme: CUBE_THEMES.${entry.value}`;
    return `${entry.name}: ${plain(entry.value)}`;
  });
  if (colours.length > 0)
    lines.push(`colours: { ${colours.map((entry) => `${entry.name.slice(8)}: ${quote(entry.value)}`).join(", ")} }`);
  return lines;
}

export const builder = familyEmbedBuilder({
  id: "kyuubu",
  packageName: PACKAGE,
  major: VERSION.split(".")[0],
  site: SITE,
  title: "Kyuubu",
  titleJa: "キューブの埋め込み",
  component: "Cube",
  selector: "app-cube",
  defaultMaker: "view",
  makers: MAKERS,
  options: CUBE_OPTIONS,
  groups: CUBE_OPTION_GROUPS,
  leftOut: CUBE_OPTIONS_LEFT_OUT,
  unit: (option) => (option.id === "time" ? "s" : option.id.endsWith("-ms") ? "ms" : ""),
  code: ({ maker, format, call, literal, attrs, spec, tagOf, cdn }) => {
    const themed = call.some((entry) => entry.name === "theme");
    const imports = (names) => `import { ${names.join(", ")} } from "${PACKAGE}";`;
    if (maker === "view" || maker === "cuboid") {
      const cuboid = maker === "cuboid";
      const dims = cuboid ? parseCuboidDims(call.find((entry) => entry.name === "dims").value) : null;
      if (cuboid && dims === null) return "";
      if (format === "element")
        return `<script type="module" src="${SITE}cuboid-view.js"></script>\n${tagOf(spec, attrs)}`;
      if (format === "iframe" || format === "url") return undefined;

      const view = cuboid ? "CuboidView" : "CubeView";
      const component = cuboid ? "KyuubuCuboid" : "Kyuubu";
      const title = cuboid ? "Cuboid" : "Cube";
      const lines = objectLines(call, dims);
      const names = [view, ...(themed ? ["CUBE_THEMES"] : [])];
      const sources = cuboid
        ? `${themed ? `${imports(["CUBE_THEMES"])}\n` : ""}import { CuboidView } from "${PACKAGE}/cuboid/draw";`
        : imports(names);
      if (format === "html") {
        const base = cdn.replace("element-define.js", "");
        const themes = themed ? `  import { CUBE_THEMES } from "${base}index.js";\n` : "";
        return `<div data-cuboid-host style="width: 300px; height: 300px; position: relative"></div>\n<script type="module">\n${themes}  import { CuboidView } from "${base}cuboid/draw.js";\n  new CuboidView(document.querySelector("[data-cuboid-host]:empty"), ${literal(lines, "  ")});\n</script>`;
      }
      if (cuboid && format === "module")
        return `${sources}\n\n// #cuboid is an element with a size and position: relative.\nnew CuboidView(document.getElementById("cuboid"), ${literal(lines)});`;
      if (format === "module")
        return `${imports(names)}\n\n// #cube is an element with a size and position: relative; the cube fills it.\nnew CubeView(document.getElementById("cube"), ${literal(lines)});`;
      if (format === "react") {
        const props = lines.map((line) => {
          const at = line.indexOf(": ");
          return `${line.slice(0, at)}={${line.slice(at + 2)}}`;
        });
        const line = `<${component} ${props.join(" ")} style={{ maxWidth: 300 }} />`;
        return `${themed ? `${imports(["CUBE_THEMES"])}\n` : ""}import { ${component} } from "${PACKAGE}/react";\n\nexport function ${title}() {\n  return ${line.length > 70 ? `(\n    <${component}\n${[...props, "style={{ maxWidth: 300 }}"].map((one) => `      ${one}`).join("\n")}\n    />\n  )` : line};\n}`;
      }
      const box = `style="width: 300px; height: 300px; position: relative"`;
      const made = `new ${view}(box.value, ${literal(lines, "  ")})`;
      if (format === "vue")
        return `<script setup>\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${sources}\n\nconst box = ref(null);\nlet cube;\nonMounted(() => {\n  cube = ${made};\n});\nonBeforeUnmount(() => cube?.destroy());\n</script>\n\n<template>\n  <div ref="box" ${box}></div>\n</template>`;
      if (format === "svelte")
        return `<script>\n  import { onMount } from "svelte";\n  ${sources.replaceAll("\n", "\n  ")}\n\n  let box;\n  onMount(() => {\n    const cube = new ${view}(box, ${literal(lines, "    ")});\n    return () => cube.destroy();\n  });\n</script>\n\n<div bind:this={box} ${box}></div>`;
      if (format === "angular")
        return `import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from "@angular/core";\n${sources}\n\n@Component({\n  selector: "app-${title.toLowerCase()}",\n  template: \`<div #box ${box}></div>\`,\n})\nexport class ${title}Component implements OnDestroy {\n  private box = viewChild.required<ElementRef<HTMLElement>>("box");\n  private cube?: ${view};\n  constructor() {\n    afterNextRender(() => {\n      this.cube = new ${view}(this.box().nativeElement, ${literal(lines, "      ")});\n    });\n  }\n  ngOnDestroy() {\n    this.cube?.destroy();\n  }\n}`;
    }
    if (maker === "player" && format === "module") {
      const lines = objectLines(call);
      const names = themed ? [`import { CUBE_THEMES } from "${PACKAGE}";\n`] : [];
      return `${names.join("")}import { mountPlayer } from "${PACKAGE}/player";\n\nmountPlayer(document.getElementById("solve"), ${literal(lines)});`;
    }
    return undefined;
  },
});
export const CDN = builder.cdn;
export const FORMATS = builder.formats;
export const { entriesFor, attributesFor, embedAddress, frameSide, codeFor, allCode, liveFor, toAddress, fromAddress } =
  builder;
