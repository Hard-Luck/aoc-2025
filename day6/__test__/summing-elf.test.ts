import { describe, expect, it, vi } from "vitest";
import { NumberCrunchingElf } from "../summing-elf";
import { Calculator } from "../celephod-calculator";

class TestCalc implements Calculator {
  i: number = 1;
  inputCalculation: (calculation: string[]) => void = vi.fn();
  history: number[] = [];
  calculate: () => number = vi
    .fn()
    .mockImplementation(() => this.history.push(this.i++));
}
describe("NumberCrunchingElf", () => {
  describe("calculateAll", () => {
    it("uses the calculator to crunch the numbers", () => {
      const calculator = new TestCalc();
      const elf = new NumberCrunchingElf(
        [
          ["2", "2", "2"],
          ["3", "3", "3"],
        ],
        calculator
      );
      elf.calculateAll();
      expect(calculator.inputCalculation).toHaveBeenCalledTimes(2);
      expect(calculator.inputCalculation).toHaveBeenCalledWith(["2", "2", "2"]);
      expect(calculator.inputCalculation).toHaveBeenCalledWith(["3", "3", "3"]);
      expect(calculator.history).toEqual([1, 2]);
    });
  });
  describe("sumTotal", () => {
    it("sums the totals from the calculator History", () => {
      const calculator = new TestCalc();
      const elf = new NumberCrunchingElf([[], []], calculator);
      elf.calculateAll();
      expect(calculator.history).toEqual([1, 2]);
      const total = elf.sumTotal();
      expect(total).toBe(3);
    });
  });
});
