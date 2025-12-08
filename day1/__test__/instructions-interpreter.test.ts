import { describe, expect, it } from "vitest";
import { InstructionInterpreter } from "../instruction-interpreter";
import { MalformedDataError } from "../../utils/input-parser";

describe("InstructionInterpreter", () => {
  describe("constructor", () => {
    it("parses instructions into turns", () => {
      const instructions = ["L10"];
      const interpreter = new InstructionInterpreter(instructions);
      expect(interpreter.turns).toEqual([-10]);

      const instructions2 = ["R20", "L5", "R100", "L150"];
      const interpreter2 = new InstructionInterpreter(instructions2);
      expect(interpreter2.turns).toEqual([20, -5, 100, -150]);
    });
    it("throws an error for malformed instructions", () => {
      const instructions = ["X10", "Y20"];
      const fn = () => new InstructionInterpreter(instructions);
      expect(fn).toThrowError(MalformedDataError);
    });
  });
});
