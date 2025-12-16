export class JoltageBox {
  joltages: number[];
  constructor(joltages: number[]) {
    this.joltages = joltages;
  }
  increment(loc: number) {
    if (loc >= this.joltages.length || loc < 0) {
      throw new NonExistantJoltageError();
    }
    this.joltages[loc]++;
  }
  isEqualTo(box: JoltageBox) {
    if (this.joltages.length !== box.joltages.length) {
      return false;
    }
    for (let i = 0; i < this.joltages.length; i++) {
      if (this.joltages[i] !== box.joltages[i]) {
        return false;
      }
    }
    return true;
  }
  exceedsJoltage(box: JoltageBox) {
    for (let i = 0; i < this.joltages.length; i++) {
      if (this.joltages[i] > box.joltages[i]) {
        return true;
      }
    }
    return false;
  }
  totalDifference(box: JoltageBox) {
    let total = 0;
    for (let i = 0; i < this.joltages.length; i++) {
      total += Math.abs(this.joltages[i] - box.joltages[i]);
    }
    return total;
  }
}

export class NonExistantJoltageError extends Error {
  constructor() {
    super("Jotage not found");
  }
}
