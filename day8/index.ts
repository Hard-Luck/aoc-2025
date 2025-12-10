import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { Point3D } from "./point-3d";
import { DistanceMapper } from "./distance-mapper";
import { CurcuitMakingElf } from "./curcuit-making-elf";

const TEST_ONLY = false;
const inputReader = new Reader(8);

export function part1(input: string, iterations = 1000) {
  const parser = new InputParser(input, { strip: true });
  const rows = parser.toRows({ splitRowsOn: "," });
  const points = rows.map((row) => new Point3D(row.map(Number)));
  const distanceMapper = new DistanceMapper(points);
  const allDistances = distanceMapper.allDistances;
  const curcuitMaker = new CurcuitMakingElf(allDistances);
  curcuitMaker.group(iterations);
  const curcuitSizes = curcuitMaker.curcuitSizes;

  curcuitSizes.sort((a, b) => b - a);

  return curcuitSizes[0] * curcuitSizes[1] * curcuitSizes[2];
}
export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const rows = parser.toRows({ splitRowsOn: "," });
  const points = rows.map((row) => new Point3D(row.map(Number)));
  const distanceMapper = new DistanceMapper(points);
  const allDistances = distanceMapper.allDistances;
  const curcuitMaker = new CurcuitMakingElf(allDistances);
  curcuitMaker.group();
  console.log(curcuitMaker.lastConnection);
  return (
    Number(curcuitMaker.lastConnection?.[0][0]) *
    Number(curcuitMaker.lastConnection?.[1][0])
  );
}

if (!TEST_ONLY) {
  const part1Answer = part1(inputReader.read());
  const part2Answer = part2(inputReader.read());

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
