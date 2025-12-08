import Reader from "../reader";
import { InputParser, MalformedDataError } from "../utils/input-parser";
import { Range, RangeManager } from "./range";
import { SpoilageSorter } from "./spoilage-sorter";

const inputReader = new Reader(5);
const input = inputReader.read();

export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const [unparsedRanges, ids] = parser.toChunks();
  const ranges = unparsedRanges.map((range) => new Range(range));
  const sorter = new SpoilageSorter({ ids: ids.map(Number), ranges });
  sorter.sort();
  return sorter.freshCount;
}

export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const unparsedRanges = parser.toChunks()[0];
  const ranges = unparsedRanges.map((range) => new Range(range));
  const rangeManager = new RangeManager(ranges);
  rangeManager.sort();
  rangeManager.simplify();
  return rangeManager.sumTotal();
}

let TEST_ONLY = false;
if (!TEST_ONLY) {
  const part1Answer = part1(input);
  const part2Answer = part2(input);

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
