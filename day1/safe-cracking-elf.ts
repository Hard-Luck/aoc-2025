import { Safe } from "./safe";

export class SafeCrackingElf {
  private landedOnZero: number;
  private clocked: number;
  private safe: Safe;
  private dialTurns: number[];
  constructor(safe: Safe, dialTurns: number[]) {
    this.landedOnZero = 0;
    this.clocked = 0;
    this.safe = safe;
    this.dialTurns = dialTurns;
  }
  crackSafe() {
    for (const turn of this.dialTurns) {
      this.safe.rotate(turn);
      if (this.safe.currentPosition === 0) {
        this.landedOnZero += 1;
      }
    }
  }
  crackSafeTrackingAllZeros() {
    for (const turn of this.dialTurns) {
      const effectiveTurn = turn % 100;
      if (turn > 0) {
        if (
          this.safe.currentPosition + effectiveTurn >= 100 &&
          this.safe.currentPosition !== 0
        ) {
          this.clocked += 1;
        }
      }
      if (turn < 0) {
        if (
          this.safe.currentPosition + effectiveTurn <= 0 &&
          this.safe.currentPosition !== 0
        ) {
          this.clocked += 1;
        }
      }
      this.clocked += Math.floor(Math.abs(turn / 100));
      this.safe.rotate(turn);
    }
  }

  // Calculate how many times zero was passed
  get landedOnZeroTally(): number {
    return this.landedOnZero;
  }
  get passedZeroTally(): number {
    return this.clocked;
  }
}
