import { Range } from "./range";

export class SpoilageSorter {
  private ids: number[];
  private ranges: Range[];
  private spoiled: number[];
  private fresh: number[];
  constructor({ ids, ranges }: { ids: number[]; ranges: Range[] }) {
    this.ids = ids;
    this.ranges = ranges;
    this.spoiled = [];
    this.fresh = [];
  }
  get freshIds() {
    return [...this.fresh];
  }
  get spoiledIds() {
    return [...this.spoiled];
  }
  get spoiledCount() {
    return this.spoiled.length;
  }
  get freshCount() {
    return this.freshIds.length;
  }
  sort() {
    this.ids.forEach((id) => {
      if (this.ranges.some((range) => range.inRange(id))) {
        this.fresh?.push(id);
      } else {
        this.spoiled?.push(id);
      }
    });
  }
}

export class NotSortedError extends Error {
  constructor() {
    super("Items not sorted");
  }
}
