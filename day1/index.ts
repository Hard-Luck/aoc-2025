import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { InstructionInterpreter } from "./instruction-interpreter";
import { Safe } from "./safe";
import { SafeCrackingElf } from "./safe-cracking-elf";

const inputReader = new Reader(1);

export function part1(input: string) {
  const safe = new Safe();
  const inputParser = new InputParser(input, { strip: true });
  const instructions = inputParser.toRows();
  const interpreter = new InstructionInterpreter(instructions);
  const dialTurns = interpreter.turns;
  const safeCrackingElf = new SafeCrackingElf(safe, dialTurns);

  safeCrackingElf.crackSafe();

  return safeCrackingElf.landedOnZeroTally;
}

export function part2(input: string) {
  const safe = new Safe();
  const inputParser = new InputParser(input, { strip: true });
  const instructions = inputParser.toRows();
  const interpreter = new InstructionInterpreter(instructions);
  const dialTurns = interpreter.turns;
  const safeCrackingElf = new SafeCrackingElf(safe, dialTurns);

  safeCrackingElf.crackSafeTrackingAllZeros();
  return safeCrackingElf.passedZeroTally;
}

const input = inputReader.read();

const TEST_ONLY = false;

if (!TEST_ONLY) {
  const part1Answer = part1(input);
  const part2Answer = part2(input);

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
