import { CuboidView } from "./dist/cuboid/draw.js";
import { parseCuboidDims } from "./dist/cuboid/index.js";
import { CUBE_OPTIONS, CUBE_THEMES } from "./dist/index.js";

const rows = CUBE_OPTIONS.filter((option) => option.names.cuboid !== undefined);

function optionsFrom(read) {
  const options = { dims: parseCuboidDims(read("dims") ?? "") ?? [3, 3, 3], colours: {} };
  for (const row of rows) {
    const name = row.names.cuboid;
    const value = read(name);
    if (name === "dims" || value === null || value === "") continue;
    if (row.kind === "number") {
      const number = Number(value);
      if (Number.isFinite(number)) options[name] = Math.max(row.range.min, Math.min(row.range.max, number));
    } else if (row.kind === "boolean") {
      if (["0", "1", "false", "true"].includes(value)) options[name] = value === "1" || value === "true";
    } else if (row.kind === "choice") {
      if (row.choices.includes(value)) options[name] = name === "theme" ? CUBE_THEMES[value] : value;
    } else if (row.kind === "colour") {
      if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value)) {
        if (name === "plastic") options.plastic = value;
        else options.colours[name.slice(8)] = value;
      }
    } else {
      options[name] = value;
    }
  }
  return options;
}

export function drawCuboid(host, read) {
  return new CuboidView(host, optionsFrom(read));
}

class CuboidElement extends HTMLElement {
  static observedAttributes = rows.map((row) => row.names.cuboid.toLowerCase());
  view = null;

  connectedCallback() {
    this.style.display ||= "block";
    this.style.position ||= "relative";
    this.style.width ||= "min(100%, 300px)";
    this.style.aspectRatio ||= "1";
    this.view = drawCuboid(this, (name) => this.getAttribute(name));
  }

  attributeChangedCallback(_name, before, after) {
    if (this.view === null || before === after) return;
    const options = optionsFrom((name) => this.getAttribute(name));
    if (options.dims.every((side, at) => side === this.view.dims[at])) options.state = this.view.state;
    this.view.destroy();
    this.view = new CuboidView(this, options);
  }

  disconnectedCallback() {
    this.view?.destroy();
    this.view = null;
  }
}

if (!customElements.get("kyuubu-cuboid-view")) customElements.define("kyuubu-cuboid-view", CuboidElement);
