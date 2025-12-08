import { describe, expect, it, vi } from "vitest";
import { SafeCrackingElf } from "../safe-cracking-elf";
import { Safe } from "../safe";

describe("SafeCrackingElf", () => {
  describe("crackSafe", () => {
    it("should turn the dial for each entry", () => {
      const safe = new Safe();
      const rotateSpy = vi.spyOn(safe, "rotate");
      const dialTurns = [10, -20, 30];
      const elf = new SafeCrackingElf(safe, dialTurns);

      elf.crackSafe();

      expect(rotateSpy).toHaveBeenCalledTimes(dialTurns.length);
      dialTurns.forEach((turn, index) => {
        expect(rotateSpy).toHaveBeenNthCalledWith(index + 1, turn);
      });
    });
    it("should count times landing on zero", () => {
      const safe = new Safe();
      const dialTurns = [-50, 50, 50];
      const elf = new SafeCrackingElf(safe, dialTurns);

      elf.crackSafe();

      expect(elf.landedOnZeroTally).toBe(2);
    });
  });
  describe("crackSafeTrackingAllZeros", () => {
    it("should track a single rotatin landing on zero", () => {
      const safe = new Safe();
      const dialTurns = [50];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();
      expect(elf.passedZeroTally).toBe(1);
    });
    it("should track a single rotation passing zero without landing on it", () => {
      const safe = new Safe();
      const dialTurns = [51];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();
      expect(elf.passedZeroTally).toBe(1);
    });
    it("should track a single rotation passing zero backwards without landing on it", () => {
      const safe = new Safe();
      const dialTurns = [-51];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();
      expect(elf.passedZeroTally).toBe(1);
    });

    it("should track a single rotation bigger than a full rotation", () => {
      const safe = new Safe();
      const moreDialTurns = [101];
      const elf2 = new SafeCrackingElf(safe, moreDialTurns);
      elf2.crackSafeTrackingAllZeros();

      expect(elf2.passedZeroTally).toBe(1);
    });
    it("should handle full rotation starting and ending on zero", () => {
      const safe = new Safe();
      const dialTurns = [50, 100];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();
      expect(elf.passedZeroTally).toBe(2);
    });
    it("should handle full rotations starting on zero but not landing on it", () => {
      const safe = new Safe();
      const dialTurns = [50, 100, 101];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();

      expect(elf.passedZeroTally).toBe(3);
    });
    it("should handle large rotations", () => {
      const safe = new Safe();
      const dialTurns = [-50, 1000, 1, 200];
      const elf = new SafeCrackingElf(safe, dialTurns);
      elf.crackSafeTrackingAllZeros();

      expect(elf.passedZeroTally).toBe(13);
    });
    it("should count passing zero without landing on it", () => {
      const safe = new Safe();
      const elf = new SafeCrackingElf(safe, [-51]);
      elf.crackSafeTrackingAllZeros();

      expect(elf.passedZeroTally).toBe(1);
      expect(elf.landedOnZeroTally).toBe(0);
    });
    it("should count passing zero back and forth without landing on it", () => {
      const safe = new Safe();
      const elf = new SafeCrackingElf(safe, [-100, 200, -300, 400]);
      elf.crackSafeTrackingAllZeros();

      expect(elf.passedZeroTally).toBe(10);
      expect(elf.landedOnZeroTally).toBe(0);
    });
  });
});
