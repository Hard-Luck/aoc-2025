import { describe, expect, it, vi } from "vitest";
import { RepeatChecker } from "../repeat-checker";
import { IdValidatingElf } from "../id-validating-elf";
import { Range } from "../../day5/range";

describe("ID Validating ELF", () => {
  describe("validateIDs", () => {
    it("validates IDs according to ELF criteria", () => {
      const checker: RepeatChecker = {
        check: vi.fn(),
      };
      const ranges: Range[] = [new Range("10-15"), new Range("20-25")];
      const elf = new IdValidatingElf(ranges, checker);

      elf.validateIds();

      let expectedCallCount = 0;
      ranges.forEach((range) => {
        for (let i = range.lowerLimit; i <= range.upperLimit; i++) {
          expectedCallCount++;
          expect(checker.check).toHaveBeenCalledWith(i);
        }
      });
      expect(checker.check).toHaveBeenCalledTimes(expectedCallCount);
    });
  });
});
