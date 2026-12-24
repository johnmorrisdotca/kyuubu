import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

const box = document.createElement("div");
box.style.cssText = "width: 320px; height: 320px; position: relative";
document.body.append(box);
new CubeView(box, { size: 3, theme: CUBE_THEMES.paper });
