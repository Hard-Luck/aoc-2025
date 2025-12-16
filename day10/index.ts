import { log } from "console";
import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { ButtonPressingElf } from "./ButtonPressingElf";
import { JoltageBox } from "./joltage-box";
import { JoltageManagingElf } from "./joltage-managing-elf";
import { LightBox } from "./lightbox";
import { ManualReader } from "./manual-reader";

const inputReader = new Reader(10);

export function part1(input: string) {
  const parsed = new InputParser(input, { strip: true }).toRows();
  const manualReader = new ManualReader(parsed);
  let total = 0;
  for (const line of manualReader.lines) {
    const lights = new LightBox(line[0].length);
    const buttonPresser = new ButtonPressingElf(lights, line[0]);
    total += buttonPresser.findLeastClicksToSetCorrectly(line[1]) || 0;
  }
  return total;
}
export function part2(input: string) {
  const parsed = new InputParser(input, { strip: true }).toRows();
  const manualReader = new ManualReader(parsed);
  let total = 0;
  let i = 1;
  for (const line of manualReader.lines) {
    log(`line: ${i++} of ${manualReader.lines.length}`);
    const joltages = line[2];
    const joltageManager = new JoltageManagingElf(new JoltageBox(joltages));
    total += joltageManager.findFewestPresses(line[1]) || 0;
  }
  return total;
}
const TEST_ONLY = false;
if (!TEST_ONLY) {
  // const part1Answer = part1(inputReader.read());
  const part2Answer = part2(inputReader.read());
  //console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
