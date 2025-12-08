import { describe, expect, it } from "vitest";
import { InputParser, MalformedDataError } from "..";

describe("InputParser", () => {
  describe("constructor", () => {
    it("optionally strips whitespace from beginning and end of input", () => {
      const input = "  123\n456\n789 ";
      const parser = new InputParser(input, { strip: true });
      const expected = "123\n456\n789";
      expect(parser.input).toEqual(expected);
    });
  });
  describe("toGrid", () => {
    it("separates a string into its individual characters and turns into X by X grid", () => {
      const input = "123\n456\n789";
      const parser = new InputParser(input);
      const grid = parser.toGrid();
      const expected = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
      ];
      expect(grid.state).toEqual(expected);
    });

    it("throws MalformedData if data isn't correct shape", () => {
      const malformedInput = "123\n456\n78";
      const parser = new InputParser(malformedInput);
      expect(() => parser.toGrid()).toThrowError(MalformedDataError);
    });
  });
  describe("toChunks", () => {
    it("separates data that has been split into distinct chunks in (double new lines)", () => {
      const input = "123\n\n456";
      const parser = new InputParser(input);
      const dataInChunks = parser.toChunks();
      expect(dataInChunks).toHaveLength(2);
    });
    it("separates each chunk by line", () => {
      const input = "123\n456\n987\n\n789\n321";
      const parser = new InputParser(input);
      const dataInChunks = parser.toChunks();
      expect(dataInChunks).toHaveLength(2);
      const [chunk1, chunk2] = dataInChunks;
      expect(chunk1).toHaveLength(3);
      expect(chunk2).toHaveLength(2);
    });
    it("handles data split by more than 2 new lines", () => {
      const input = "123\n\n\n\n456";
      const parser = new InputParser(input);
      const dataInChunks = parser.toChunks();
      expect(dataInChunks).toHaveLength(2);
    });
  });
  describe("toRows", () => {
    it("splits input by each line", () => {
      const input = "123\n456\n789";
      const parser = new InputParser(input);
      const dataRows = parser.toRows();
      const expected = ["123", "456", "789"];
      expect(dataRows).toEqual(expected);
    });
    it("can split by commas", () => {
      const input = "123,456,789";
      const parser = new InputParser(input);
      const dataRows = parser.toRows({ separator: "," });
      const expected = ["123", "456", "789"];
      expect(dataRows).toEqual(expected);
    });
    it("splits the rows if passed argument", () => {
      const input = "123,456,789";
      const parser = new InputParser(input);
      const dataRows = parser.toRows({ separator: ",", splitRowsOn: "" });
      const expected = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
      ];
      expect(dataRows).toEqual(expected);
    });
  });
});
