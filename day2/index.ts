import { Range } from "../day5/range";
import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { IdValidatingElf } from "./id-validating-elf";
import {
  RepeatedMoreThanOnceChecker,
  StrictlyRepeatedTwiceChecker,
} from "./repeat-checker";

const inputReader = new Reader(2);

export function part1(input: string) {
  const inputParser = new InputParser(input, { strip: true });
  const unparsedRanges = inputParser.toRows({ separator: "," });
  const ranges = unparsedRanges.map((range) => new Range(range));
  const checker = new StrictlyRepeatedTwiceChecker();
  const ValidatorElf = new IdValidatingElf(ranges, checker);

  const total = ValidatorElf.validateIds();

  return total;
}

export function part2(input: string) {
  const inputParser = new InputParser(input, { strip: true });
  const unparsedRanges = inputParser.toRows({ separator: "," });
  const ranges = unparsedRanges.map((range) => new Range(range));
  const checker = new RepeatedMoreThanOnceChecker();
  const ValidatorElf = new IdValidatingElf(ranges, checker);

  const total = ValidatorElf.validateIds();
  return total;
}
const input = inputReader.read();

const TEST_ONLY = false;

if (!TEST_ONLY) {
  const part1Answer = part1(input);
  const part2Answer = part2(input);

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
