import { Calculator } from "./celephod-calculator";

export class NumberCrunchingElf {
  private calculator: Calculator;
  private instructions: string[][];
  constructor(instructions: string[][], calculator: Calculator) {
    this.calculator = calculator;
    this.instructions = instructions;
  }
  calculateAll() {
    for (const instruction of this.instructions) {
      this.calculator.inputCalculation(instruction);
      this.calculator.calculate();
    }
  }
  sumTotal() {
    return this.calculator.history.reduce((a, c) => a + c);
  }
}
