import { describe, expect, it } from "vitest";
import { ManualReader } from "../manual-reader";
import { JoltageManagingElf } from "../joltage-managing-elf";
import { JoltageBox } from "../joltage-box";
import { log } from "node:console";

describe("JoltageMangingElf", () => {
  describe("findFewestPresses", () => {
    it("finds solution needed a single click", () => {
      const manual = new ManualReader(["### (0) (1) (2) {0,0,1}"]);
      const requiredJoltages = manual.lines[0][2];
      log(requiredJoltages);
      const joltagebox = new JoltageBox(requiredJoltages);
      const elf = new JoltageManagingElf(joltagebox);
      expect(elf.findFewestPresses(manual.getline(1)[1])).toBe(1);
    });
    it("finds solution needed a multiple clicks", () => {
      const manual = new ManualReader(["### (0) (1) (1,2) (2) {0,2,3}"]);
      const requiredJoltages = manual.lines[0][2];
      const joltagebox = new JoltageBox(requiredJoltages);
      const elf = new JoltageManagingElf(joltagebox);
      expect(elf.findFewestPresses(manual.getline(1)[1])).toBe(3);
    });
  });
});
