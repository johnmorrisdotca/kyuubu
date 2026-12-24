import { renderToString } from "react-dom/server";
import { Cube } from "./cube";

console.log(renderToString(<Cube />));
