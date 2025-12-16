import { expect, describe, it, test } from "vitest";
import { JoltageBox, NonExistantJoltageError } from "../joltage-box";

describe("JoltageBox", () => {
  describe("increment", () => {
    it("increments the joltage in the correct location", () => {
      const joltageBox = new JoltageBox([0, 0, 0, 0, 0]);
      joltageBox.increment(0);
      expect(joltageBox.joltages).toEqual([1, 0, 0, 0, 0]);
      joltageBox.increment(3);
      expect(joltageBox.joltages).toEqual([1, 0, 0, 1, 0]);
    });
    it("throws if trying to increment a joltage that is out of range", () => {
      const joltageBox = new JoltageBox([0, 0]);
      const fn = () => joltageBox.increment(100);
      expect(fn).toThrowError(NonExistantJoltageError);
    });
  });
  describe("isEqualTo", () => {
    it("returns false if boxes are different length", () => {
      const joltageBox1 = new JoltageBox([0, 0, 0, 0]);
      const joltageBox2 = new JoltageBox([0, 0, 0, 0, 0]);
      expect(joltageBox1.isEqualTo(joltageBox2)).toBe(false);
    });
    it("returns true if boxes have the same values", () => {
      const joltageBox1 = new JoltageBox([0, 0, 0, 0, 0]);
      const joltageBox2 = new JoltageBox([0, 0, 0, 0, 0]);
      expect(joltageBox1.isEqualTo(joltageBox2)).toBe(true);
    });
    it("returns false if boxes have the different values", () => {
      const joltageBox1 = new JoltageBox([0, 1, 0, 0, 0]);
      const joltageBox2 = new JoltageBox([0, 0, 0, 0, 0]);
      expect(joltageBox1.isEqualTo(joltageBox2)).toBe(false);
    });
  });
  describe("exceedsJoltage", () => {
    it("returns true if a joltage has exceeded ideal", () => {
      const joltageBox1 = new JoltageBox([0, 1, 0, 0, 0]);
      const joltageBox2 = new JoltageBox([0, 0, 0, 0, 0]);
      expect(joltageBox1.exceedsJoltage(joltageBox2)).toBe(true);
    });
    it("returns false if all joltage are under ideal", () => {
      const joltageBox1 = new JoltageBox([0, 0, 0, 0, 0]);
      const joltageBox2 = new JoltageBox([1, 1, 1, 1, 1]);
      expect(joltageBox1.exceedsJoltage(joltageBox2)).toBe(false);
    });
    it("returns false if joltages are at the ideal", () => {
      const joltageBox1 = new JoltageBox([1, 0, 1, 0, 0]);
      const joltageBox2 = new JoltageBox([1, 1, 1, 1, 1]);
      expect(joltageBox1.exceedsJoltage(joltageBox2)).toBe(false);
    });
  });
  describe("totalDifference", () => {
    it("returns total diff between boxes", () => {
      const joltageBox1 = new JoltageBox([2, 2, 2]);
      const joltageBox2 = new JoltageBox([1, 1, 1]);
      expect(joltageBox2.totalDifference(joltageBox1)).toBe(3);
    });
  });
});
