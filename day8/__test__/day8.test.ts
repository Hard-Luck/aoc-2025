import { describe, test, expect } from "vitest";
import { part1, part2 } from "../index";
import { examples } from "../example-inputs";

describe("Day 8", () => {
  describe("Part 1", () => {
    test.each(
      examples
        .filter((ex) => ex.part1 !== null)
        .map((ex, i) => [i + 1, ex.part1, ex.input])
    )("input %d - expected: %d", (index, expected, input) => {
      const result = part1(input, 10);
      expect(result).toBe(expected);
    });
  });

  describe("Part 2", () => {
    test.each(
      examples
        .filter((ex) => ex.part2 !== null)
        .map((ex, i) => [i + 1, ex.part2, ex.input])
    )("input %d - expected: %d", (index, expected, input) => {
      const result = part2(input);
      expect(result).toBe(expected);
    });
  });
});
