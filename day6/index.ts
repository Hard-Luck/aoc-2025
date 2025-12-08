import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { CelephodCalculator } from "./celephod-calculator";
import { CelephodTranslator } from "./celephod-translator";
import { CalculationColumniser } from "./columniser";
import { NumberCrunchingElf } from "./summing-elf";

const inputReader = new Reader(6);
const input = inputReader.read();

export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const rows = parser.toRows({ splitRowsOn: /\s+/ });
  const columniser = new CalculationColumniser(rows);
  const calculator = new CelephodCalculator();
  const numberCruncher = new NumberCrunchingElf(columniser.data, calculator);
  numberCruncher.calculateAll();
  return numberCruncher.sumTotal();
}
export function part2(input: string) {
  const parser = new InputParser(input);
  const rows = parser.toRows({ raw: true });
  const columniser = new CalculationColumniser(rows);
  const calculator = new CelephodCalculator();
  const translator = new CelephodTranslator(columniser.data);
  const translatedCalculations = translator.translate();
  const numberCruncher = new NumberCrunchingElf(
    translatedCalculations,
    calculator
  );
  numberCruncher.calculateAll();
  return numberCruncher.sumTotal();
}

const TEST_ONLY = false;

if (!TEST_ONLY) {
  const part1Answer = part1(input);
  const part2Answer = part2(input);

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
