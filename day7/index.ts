import Reader from "../reader";
import { Grid } from "../utils/grid";
import { InputParser } from "../utils/input-parser";
import { QuantumTachyoManifolds, TachyonManifolds } from "./manifolds";

const inputReader = new Reader(7);

export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const grid = parser.toGrid();
  const manifolds = new TachyonManifolds(grid);
  manifolds.shineBeam();

  return manifolds.lightSplitCount;
}
export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const grid = parser.toGrid();
  const manifolds = new QuantumTachyoManifolds(grid);
  const [sy, sx] = manifolds.lightEntryPoint;
  return manifolds.getQuantumPathsFrom(sy, sx);
}

const TEST_ONLY = false;
if (!TEST_ONLY) {
  const part1Answer = part1(inputReader.read());
  const part2Answer = part2(inputReader.read());

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
