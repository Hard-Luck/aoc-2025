import Reader from "../reader";
import { Grid } from "../utils/grid";
import { InputParser } from "../utils/input-parser";

const inputReader = new Reader(4);
const input = inputReader.read();

export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const grid = parser.toGrid();
  let total = 0;
  for (let y = 0; y < grid.state.length; y++) {
    const row = grid.state[y];
    for (let x = 0; x < row.length; x++) {
      if (grid.valueAt(y, x) !== "@") {
        continue;
      }
      const neighbourCoords = grid.findNeighbours(y, x);
      let rolls = 0;
      for (const [ny, nx] of neighbourCoords) {
        if (grid.valueAt(ny, nx) === "@") {
          rolls++;
        }
      }
      if (rolls < 4) {
        total += 1;
      }
    }
  }
  return total;
}
export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const grid = parser.toGrid();
  let total = 0;
  let previous = -1;
  while (total !== previous) {
    previous = total;
    for (let y = 0; y < grid.state.length; y++) {
      const row = grid.state[y];
      for (let x = 0; x < row.length; x++) {
        if (grid.valueAt(y, x) !== "@") {
          continue;
        }
        const neighbourCoords = grid.findNeighbours(y, x);
        let rolls = 0;
        for (const [ny, nx] of neighbourCoords) {
          if (grid.valueAt(ny, nx) === "@") {
            rolls++;
          }
        }
        if (rolls < 4) {
          grid.setValueAt(y, x, ".");
          total += 1;
        }
      }
    }
  }
  return total;
}

const part1Answer = part1(input);
const part2Answer = part2(input);

console.log(`Part1: ${part1Answer}`);
console.log(`Part2: ${part2Answer}`);
