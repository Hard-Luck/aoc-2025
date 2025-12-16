import { log } from "node:console";
import Reader from "../reader";
import { InputParser } from "../utils/input-parser";

const inputReader = new Reader(12);

export function part1(input: string) {
  const chunks = input.split(/\n\n/);
  let total = 0;
  const grids = chunks.pop() as string;
  const chunksUpperBound = chunks.map((x) => x.match(/#/g)!.length);
  const split = grids?.split("\n").map((x) => x.split(": "));
  for (const [size, needs] of split) {
    const [cols, rows] = size.split("x").map(Number);
    const counts = needs.match(/\d+/g)!.map(Number);
    const freedomFactor = freedom(cols, rows, counts, chunksUpperBound);
    if (freedomFactor > 0) {
      total++;
    }
  }
  return total;
}
function freedom(
  cols: number,
  rows: number,
  counts: number[],
  upperBounds: number[]
) {
  const max = cols * rows;
  const lowerBound = counts.reduce((a, c, i) => {
    return a + c * upperBounds[i];
  }, 0);
  const freedom = max - lowerBound;

  return freedom;
}
// Dissapointing that this inspection clearly indicated the bounds of the solution.

const part1Answer = part1(inputReader.read());

console.log(`Part1: ${part1Answer}`);
