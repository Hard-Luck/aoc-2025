import { describe, expect, it } from "vitest";
import {
  RepeatChecker,
  RepeatedMoreThanOnceChecker,
  StrictlyRepeatedTwiceChecker,
} from "../repeat-checker";

describe("RepeatChecker", () => {
  describe("isStrictlyRepeatedTwice", () => {
    it("return false for numbers with odd number of digits", () => {
      const invalidNumbers = [1, 123, 12345, 1234567];
      const checker = new StrictlyRepeatedTwiceChecker();
      invalidNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(false);
      });
    });
    it("returns true for numbers that are made of the same digit repeated twice", () => {
      const validNumbers = [11, 22, 33];
      const checker = new StrictlyRepeatedTwiceChecker();
      validNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(true);
      });
    });
    it("returns false for numbers that are not made of the same digit repeated twice", () => {
      const invalidNumbers = [12, 23, 34, 1112, 1222];
      const checker = new StrictlyRepeatedTwiceChecker();
      invalidNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(false);
      });
    });
    it("returns true for larger numbers that are made of the same digit repeated twice", () => {
      const validNumbers = [1212, 3434, 567567, 123123];
      const checker = new StrictlyRepeatedTwiceChecker();
      validNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(true);
      });
    });
  });
  describe("isRepeatedMoreThanOnce", () => {
    it("returns true for numbers that are made of a sequence repeated more than once", () => {
      const validNumbers = [11, 1212, 123123, 5656, 9999, 123123123];
      const checker = new RepeatedMoreThanOnceChecker();
      validNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(true);
      });
    });
    it("returns false for numbers that are not made of a sequence repeated more than once", () => {
      const invalidNumbers = [1, 12, 123, 1234, 12345, 123456];
      const checker = new RepeatedMoreThanOnceChecker();
      invalidNumbers.forEach((num) => {
        expect(checker.check(num)).toBe(false);
      });
    });
  });
});
