import { describe, expect, it } from "vitest";
CelephodTranslator;
import { MalformedDataError } from "../../utils/input-parser";
import { CelephodTranslator } from "../celephod-translator";

describe("CelephodTranslator", () => {
  describe("translate", () => {
    it("translates the columns into celephod (numbers ordered vertially and grouped by siginficance of digit top to bottom", () => {
      const input = [
        ["123", "45", "+"],
        ["11", "22", "*"],
      ];
      const translator = new CelephodTranslator(input);
      const translation = translator.translate();
      expect(translation).toEqual([
        ["14", "25", "3", "+"],
        ["12", "12", "*"],
      ]);
    });
  });
});
