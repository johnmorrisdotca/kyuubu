// A server makes a scramble from a seed, turns a cube by it, and checks an answer. No DOM, no browser globals.
import { cubeSolved, randomScramble, seededRandom, solvedCube, turnAll, undoAll } from "@johnmorrisdotca/kyuubu";

const scramble = randomScramble(3, 25, seededRandom("club night"));
const cube = turnAll(solvedCube(3), 3, scramble);
console.log(cubeSolved(cube, 3), cubeSolved(turnAll(cube, 3, undoAll(scramble)), 3));
