import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

// <div id="cube" style="width: 320px; height: 320px; position: relative"></div>
new CubeView(document.getElementById("cube"), { size: 3, theme: CUBE_THEMES.paper });
