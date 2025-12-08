import { describe, expect, it, test } from "vitest";
import { CalculationColumniser } from "../columniser";
import { MalformedDataError } from "../../utils/input-parser";

describe("columniser", () => {
  describe("initilised", () => {
    it("formats data given in rows into their columns", () => {
      const data = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
      ];

      const expected = [
        ["1", "4", "7"],
        ["2", "5", "8"],
        ["3", "6", "9"],
      ];

      const columniser = new CalculationColumniser(data);
      expect(columniser.data).toEqual(expected);
    });
    it("throws an error if the data isn't rectangular", () => {
      const data = [["1", "3"], ["1"]];
      const fn = () => new CalculationColumniser(data);
      expect(fn).toThrowError(MalformedDataError);
    });
    it("columnises unsplit rows", () => {
      const data = ["123 328", " 45 64 ", "  6 98 ", "*   +  "];
      const expected = [
        ["123", " 45", "  6", "*  "],
        ["328", "64 ", "98 ", "+  "],
      ];
      const columniser = new CalculationColumniser(data);
      expect(columniser.data).toEqual(expected);
    });
  });
});
