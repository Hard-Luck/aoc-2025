import { describe, expect, it } from "vitest";
import { Range } from "../range";
import { SpoilageSorter } from "../spoilage-sorter";

describe("SpoilageSorter", () => {
  describe("sort", () => {
    it("sorts valid ids from a single range", () => {
      const rangeString = "1-3";
      const range = new Range(rangeString);
      const validIds = [1, 2, 3];
      const sorter = new SpoilageSorter({ ids: validIds, ranges: [range] });
      sorter.sort();
      const freshItemIds = sorter.freshIds;
      expect(freshItemIds).toEqual(validIds);
    });
    it("sorts invalid ids from a single range", () => {
      const rangeString = "1-3";
      const range = new Range(rangeString);
      const invalidIds = [11, 22, 33];
      const sorter = new SpoilageSorter({ ids: invalidIds, ranges: [range] });
      sorter.sort();
      const spoiledItemIds = sorter.spoiledIds;
      expect(spoiledItemIds).toEqual(invalidIds);
    });

    it("has numberOfFreshIds", () => {
      const rangeString = "1-3";
      const range = new Range(rangeString);
      const validIds = [1, 2, 3];
      const sorter = new SpoilageSorter({ ids: validIds, ranges: [range] });
      sorter.sort();
      expect(sorter.freshCount).toBe(3);
    }),
      it("has numberOfSpoiledIds", () => {
        const rangeString = "1-3";
        const range = new Range(rangeString);
        const invalidIds = [11, 22, 33];
        const sorter = new SpoilageSorter({ ids: invalidIds, ranges: [range] });
        sorter.sort();
        expect(sorter.spoiledCount).toBe(3);
      });
    it("sorts from multiple ranges", () => {
      const range1 = new Range("1-3");
      const range2 = new Range("33-34");
      const validIds = [1, 2, 33];
      const invalidIds = [11, 22];
      const sorter = new SpoilageSorter({
        ids: [...invalidIds, ...validIds],
        ranges: [range1, range2],
      });
      sorter.sort();
      const spoiledItemIds = sorter.spoiledIds;
      expect(sorter.spoiledCount).toBe(2);
      expect(spoiledItemIds).toEqual(invalidIds);
      const freshItemIds = sorter.freshIds;
      expect(sorter.freshCount).toBe(3);
      expect(freshItemIds).toEqual(validIds);
    });
  });
});
