import { describe, it, expect, vi } from "vitest";
import { MalformedDataError } from "../../utils/input-parser";
import { NoOverlapError, Range, RangeManager } from "../range";
describe("Range", () => {
  describe("constructor", () => {
    it("sets upperlimit and lower limit when passed a range", () => {
      const rangeString = "1-3";
      const range = new Range(rangeString);
      expect(range.upperLimit).toBe(3);
      expect(range.lowerLimit).toBe(1);
    });
    it("throws an Error if range isn't parsable", () => {
      const rangeString = "1--3";
      const fn = () => new Range(rangeString);
      expect(fn).toThrowError(MalformedDataError);
    });
  });
  describe("inRange", () => {
    it("returns true when an number is in the range (inclusive ranges)", () => {
      const rangeString = "1-3";
      const validNumbers = [1, 2, 3];
      const range = new Range(rangeString);
      for (const num of validNumbers) {
        expect(range.inRange(num)).toBe(true);
      }
    });
    it("returns false for numbers outside of the range", () => {
      const rangeString = "1-3";
      const invalidNumbers = [10, 200, -4];
      const range = new Range(rangeString);
      for (const num of invalidNumbers) {
        expect(range.inRange(num)).toBe(false);
      }
    });
  });
  describe("hasOverlap", () => {
    it("returns true if 2 ranges have overlapping values", () => {
      const range = new Range("1-3");
      const overlappingMiddleOfRange = new Range("2-4");
      const overlappingEndOfRange = new Range("3-5");

      expect(range.hasOverlap(overlappingMiddleOfRange)).toBe(true);
      expect(range.hasOverlap(overlappingEndOfRange)).toBe(true);
      expect(overlappingEndOfRange.hasOverlap(range)).toBe(true);
      expect(overlappingMiddleOfRange.hasOverlap(range)).toBe(true);
    });
    it("returns false if there is no overlap", () => {
      const range = new Range("1-3");
      const notOverlapping = new Range("5-6");

      expect(range.hasOverlap(notOverlapping)).toBe(false);
      expect(notOverlapping.hasOverlap(range)).toBe(false);
    });
  });
  describe("total", () => {
    it("sums total number of values withing the range", () => {
      const range1 = new Range("0-0");
      const range2 = new Range("2-3");
      const range3 = new Range("11-13");
      const range4 = new Range("100-103");
      expect(range1.total).toBe(1);
      expect(range2.total).toBe(2);
      expect(range3.total).toBe(3);
      expect(range4.total).toBe(4);
    });
  });
  describe("forEach", () => {
    it("iterates over each range in the manager", () => {
      const range1 = new Range("0-3");

      const fn = vi.fn();
      range1.forEach(fn);
      expect(fn).toHaveBeenCalledTimes(4);
      expect(fn).toHaveBeenNthCalledWith(1, 0);
      expect(fn).toHaveBeenNthCalledWith(2, 1);
      expect(fn).toHaveBeenNthCalledWith(3, 2);
      expect(fn).toHaveBeenNthCalledWith(4, 3);
    });
  });
  describe("STATIC - merge", () => {
    it("creates a new range by merging two ranges with overlapping values", () => {
      const range1 = new Range("1-3");
      const range2 = new Range("3-5");
      const merged = Range.merge(range1, range2);
      expect(merged.upperLimit).toBe(5);
      expect(merged.lowerLimit).toBe(1);
      expect(merged).not.toBe(range1);
      expect(merged).not.toBe(range2);
    });
    it("throws an error if there is no overlap", () => {
      const range1 = new Range("1-3");
      const range2 = new Range("4-5");
      const fn = () => Range.merge(range1, range2);
      expect(fn).toThrowError(NoOverlapError);
    });
  });
});

describe("RangeManager", () => {
  describe("sort", () => {
    it("sorts by lowest value in range", () => {
      const low = new Range("0-2");
      const middle = new Range("1-3");
      const high = new Range("10-11");
      const ranges = [middle, high, low];
      const rangeManager = new RangeManager(ranges);
      rangeManager.sort();
      const sorted = rangeManager.ranges;
      expect(sorted).toEqual([low, middle, high]);
    });
  });
  describe("simplify", () => {
    it("merges 2 overlapping ranges into 1", () => {
      const range1 = new Range("0-2");
      const range2 = new Range("1-3");
      const expected = new Range("0-3");
      const rangeManager = new RangeManager([range1, range2]);
      rangeManager.simplify();
      expect(rangeManager.ranges).toEqual([expected]);
    });
    it("doesn't merge ranges with no overlap", () => {
      const range1 = new Range("0-2");
      const range2 = new Range("3-4");
      const expected = [range1, range2];
      const rangeManager = new RangeManager([range1, range2]);
      rangeManager.simplify();
      expect(rangeManager.ranges).toEqual(expected);
    });
    it("simplifies mixture of overlapping and non overlapping ranges", () => {
      const range1 = new Range("0-3");
      const range2 = new Range("1-20");
      const range3 = new Range("30-40");
      const expected = [new Range("0-20"), range3];
      const rangeManager = new RangeManager([range1, range2, range3]);
      rangeManager.simplify();
      expect(rangeManager.ranges).toEqual(expected);
    });
    it("simplifies more than one overlapping range", () => {
      const range1 = new Range("0-3");
      const range2 = new Range("1-20");
      const range3 = new Range("20-40");
      const expected = [new Range("0-40")];
      const rangeManager = new RangeManager([range1, range2, range3]);
      rangeManager.simplify();
      expect(rangeManager.ranges).toEqual(expected);
    });
  });
  describe("sumTotal", () => {
    it("sums the total of all the ranges combines", () => {
      const range1 = new Range("0-3");
      const range2 = new Range("0-20");
      const range3 = new Range("20-39");
      const range4 = new Range("100-101");
      const rangeManager = new RangeManager([range1, range2, range3, range4]);
      rangeManager.simplify();
      expect(rangeManager.sumTotal()).toBe(42);
    });
  });
});
