import { CUBE_THEMES } from "@johnmorrisdotca/kyuubu";
import { Kyuubu } from "@johnmorrisdotca/kyuubu/react";

export function Cube() {
  return <Kyuubu size={3} theme={CUBE_THEMES.paper} style={{ width: 320 }} />;
}
