import {
  type CubeMove,
  cubeSolved,
  randomScramble,
  seededRandom,
  solvedCube,
  turnAll,
  undoAll,
} from "@johnmorrisdotca/kyuubu";

const scramble: CubeMove[] = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));

// @ts-expect-error a size is a number, not a word
const wrong: number = solvedCube(3);
console.log(typeof wrong);
