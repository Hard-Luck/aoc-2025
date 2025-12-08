import { MalformedDataError } from "../utils/input-parser";

export class Range {
  private lower: number;
  private upper: number;
  constructor(rangeString: string) {
    const validRangeStringRegexp = /\d+-\d+/;
    if (!validRangeStringRegexp.test(rangeString)) {
      throw new MalformedDataError();
    }
    [this.lower, this.upper] = rangeString.split("-").map(Number);
  }
  static merge(range1: Range, range2: Range) {
    if (!range1.hasOverlap(range2)) {
      throw new NoOverlapError();
    }
    const lower = Math.min(range1.lowerLimit, range2.lowerLimit);
    const upper = Math.max(range1.upperLimit, range2.upperLimit);
    const range = `${lower}-${upper}`;
    return new Range(range);
  }
  get upperLimit() {
    return this.upper;
  }
  get lowerLimit() {
    return this.lower;
  }
  inRange(num: number) {
    return num >= this.lower && num <= this.upper;
  }
  hasOverlap(otherRange: Range) {
    return (
      (this.upperLimit >= otherRange.lowerLimit &&
        this.upperLimit <= otherRange.upperLimit) ||
      (otherRange.upperLimit >= this.lowerLimit &&
        otherRange.upperLimit <= this.upperLimit)
    );
  }
  forEach(callback: (num: number) => void) {
    for (let i = this.lower; i <= this.upper; i++) {
      callback(i);
    }
  }
  get total() {
    return this.upper - this.lower + 1;
  }
}

export class NoOverlapError extends Error {
  constructor() {
    super("Ranges do not overlap");
  }
}

export class RangeManager {
  originalRanges: Readonly<Range[]>;
  ranges: Range[];
  constructor(ranges: Range[]) {
    this.ranges = ranges;
    this.originalRanges = structuredClone(ranges);
  }
  sort() {
    this.ranges.sort((a, b) => a.lowerLimit - b.lowerLimit);
  }
  simplify() {
    let previousLength = -1;
    while (previousLength != this.ranges.length) {
      const ranges: Range[] = [];
      previousLength = this.ranges.length;
      for (let i = 0; i < this.ranges.length; i++) {
        const range = this.ranges[i];
        if (i === this.ranges.length - 1) {
          ranges.push(range);
          break;
        }
        const nextRange = this.ranges[i + 1];
        try {
          const newRange = Range.merge(range, nextRange);
          ranges.push(newRange);
          i++;
        } catch {
          ranges.push(range);
        }
      }
      this.ranges = ranges;
    }
  }
  sumTotal() {
    return this.ranges.reduce((a, c) => c.total + a, 0);
  }
}
