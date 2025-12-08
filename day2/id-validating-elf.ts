import { Range } from "../day5/range";
import { RepeatChecker } from "./repeat-checker";

export class IdValidatingElf {
  ranges: Readonly<Range[]>;
  checker: RepeatChecker;
  constructor(ranges: Range[], checker: RepeatChecker) {
    this.ranges = ranges;
    this.checker = checker;
  }

  validateIds(): number {
    let total = 0;
    this.ranges.forEach((range) => {
      range.forEach((num) => {
        if (this.checker.check(num)) {
          total += num;
        }
      });
    });
    return total;
  }
}
