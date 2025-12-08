import { describe, expect, it } from "vitest";
import { CelephodCalculator } from "../celephod-calculator";
import { MalformedDataError } from "../../utils/input-parser";

describe("CelephodCalculator", () => {
  describe("inputCalculation", () => {
    it("parses the numbers and operator from the calculation", () => {
      const calculation = ["1", "2", "+"];
      const calculator = new CelephodCalculator();
      calculator.inputCalculation(calculation);
      const numbers = calculator.numbers;
      const operation = calculator.operation;
      expect(numbers).toEqual([1, 2]);
      expect(operation).toBe("+");
    });
    it("throws an error if numbers aren't parsable", () => {
      const calculation = ["1", "NaN", "+"];
      const calculator = new CelephodCalculator();
      const fn = () => calculator.inputCalculation(calculation);
      expect(fn).toThrowError(MalformedDataError);
    });
    it("throws an error if operation isn't valid", () => {
      const calculation = ["1", "2", "NaO"];
      const calculator = new CelephodCalculator();
      const fn = () => calculator.inputCalculation(calculation);

      expect(fn).toThrowError(MalformedDataError);
    });

    it("replaces the calculation and parses the numbers and operation", () => {
      const calculation = ["1", "2", "3", "+"];
      const newCalculation = ["5", "6", "*"];
      const calculator = new CelephodCalculator();
      calculator.inputCalculation(calculation);
      calculator.inputCalculation(newCalculation);
      expect(calculator.numbers).toEqual([5, 6]);
      expect(calculator.operation).toBe("*");
    });
  });
  describe("calculate", () => {
    it("adds all the numbers when the operator is (+)", () => {
      const calculation = ["1", "2", "3", "+"];
      const calculator = new CelephodCalculator();
      calculator.inputCalculation(calculation);
      const result = calculator.calculate();
      expect(result).toBe(6);
    });
    it("multiplies all the numbers when the operator is (*)", () => {
      const calculation = ["2", "3", "4", "*"];
      const calculator = new CelephodCalculator();
      calculator.inputCalculation(calculation);

      const result = calculator.calculate();
      expect(result).toBe(24);
    });
    it("adds the result of the calculation to the history", () => {
      const calculation = ["1", "2", "3", "+"];
      const calculator = new CelephodCalculator();
      calculator.inputCalculation(calculation);

      calculator.calculate();
      expect(calculator.history).toEqual([6]);
    });
  });
});
