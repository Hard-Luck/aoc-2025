import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { FloorPlan } from "./floorplan";

const inputReader = new Reader(9);

export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const tileLocations = parser.toRows({ splitRowsOn: "," });
  const floorPlan = new FloorPlan(tileLocations);
  return floorPlan.findBiggestPossible();
}
export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const tileLocations = parser.toRows({ splitRowsOn: "," });
  const floorPlan = new FloorPlan(tileLocations);
  floorPlan.toPolygon();
  return floorPlan.findBiggestThatFits();
}

const TEST_ONLY = false;

if (!TEST_ONLY) {
  const part1Answer = part1(inputReader.read());
  const part2Answer = part2(inputReader.read());

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
