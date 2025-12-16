import Heap from "heap-js";
import { JoltageBox } from "./joltage-box";
import { ButtonCombo, Joltages } from "./manual-reader";

export class JoltageManagingElf {
  idealJoltages: JoltageBox;
  constructor(idealJoltages: JoltageBox) {
    this.idealJoltages = idealJoltages;
  }
  findFewestPresses(buttonCombos: ButtonCombo[]) {
    const visited = new Set<string>();
    const q = new Heap<[ButtonCombo, JoltageBox, number]>(
      (a, b) =>
        a[2] -
        b[2] +
        a[1].totalDifference(this.idealJoltages) -
        b[1].totalDifference(this.idealJoltages)
    );
    buttonCombos.forEach((c) => {
      const emptyBox = Array.from(
        { length: this.idealJoltages.joltages.length },
        () => 0
      );
      q.push([c, new JoltageBox(emptyBox), 0]);
    });
    let hit = 0;
    while (q.length) {
      const current = q.pop() as [ButtonCombo, JoltageBox, number];
      const [combo, box, clicks] = current;

      if (box.exceedsJoltage(this.idealJoltages)) {
        continue;
      }
      for (const c of combo) {
        box.increment(c);
      }
      if (this.idealJoltages.isEqualTo(box)) {
        return clicks + 1;
      }
      for (const combo of buttonCombos) {
        const joltages = [...box.joltages];
        q.push([combo, new JoltageBox(joltages), clicks + 1]);
      }
    }
  }
}
