import { MalformedDataError } from "../utils/input-parser";
import { ShouldNotReachError } from "../utils/should-not-reach";

export interface Calculator {
  calculate: () => number;
  history: number[];
  inputCalculation: (calculation: string[]) => void;
}
export class CelephodCalculator implements Calculator {
  private previousResults: number[] = [];
  private validOperations = ["*", "+"] as const;
  numbers: number[] = [];
  operation: (typeof this.validOperations)[number] | undefined = undefined;
  calculate() {
    if (this.operation === "+") {
      const result = this.numbers.reduce((a, c) => a + c);
      this.previousResults.push(result);
      return result;
    }
    if (this.operation === "*") {
      const result = this.numbers.reduce((a, c) => a * c);
      this.previousResults.push(result);
      return result;
    }
    throw new ShouldNotReachError();
  }
  inputCalculation(calculation: string[]) {
    this.numbers = this.parseNumbers(calculation);
    this.operation = this.parseOperation(calculation);
  }
  get history() {
    return this.previousResults;
  }
  private parseNumbers(calculation: string[]) {
    const numbers: number[] = [];
    for (let i = 0; i < calculation.length - 1; i++) {
      const number = parseInt(calculation[i]);

      if (isNaN(number)) {
        throw new MalformedDataError();
      }
      numbers.push(number);
    }
    return numbers;
  }
  private isValidOperation(
    op: string | undefined
  ): op is (typeof this.validOperations)[number] {
    return this.validOperations.some((x) => x === op);
  }
  private parseOperation(calculation: string[]) {
    const operation = calculation.at(-1)?.trim();
    if (!this.isValidOperation(operation)) {
      throw new MalformedDataError();
    }
    return operation;
  }
}
