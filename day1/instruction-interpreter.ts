import { MalformedDataError } from "../utils/input-parser";

export class InstructionInterpreter {
  turns: number[];
  constructor(instructions: string[]) {
    // Trim and filter empty lines first so we don't produce a 0 for blank rows
    const filteredInstructions = instructions
      .map((i) => i.trim())
      .filter((i) => i.length);

    this.turns = filteredInstructions.map((i) => this.parseInstruction(i));
  }
  private parseInstruction(instruction: string): number {
    if (instruction[0] === "L") {
      return parseInt(instruction.slice(1)) * -1;
    } else if (instruction[0] === "R") {
      return parseInt(instruction.slice(1));
    } else {
      throw new MalformedDataError();
    }
  }
}
