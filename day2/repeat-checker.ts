export interface RepeatChecker {
  check(num: number): boolean;
}
export class StrictlyRepeatedTwiceChecker implements RepeatChecker {
  check(num: number): boolean {
    const numAsString: string = num.toString();
    const center: number = numAsString.length / 2;
    const front: string = numAsString.slice(0, center);
    const back: string = numAsString.slice(center);

    return front === back;
  }
}

export class RepeatedMoreThanOnceChecker implements RepeatChecker {
  check(num: number): boolean {
    const numAsString: string = num.toString();
    const midpoint: number = numAsString.length / 2;
    for (let i = 1; i <= midpoint; i++) {
      const front: string = numAsString.slice(0, i);
      const re = new RegExp(front, "g");
      if (numAsString.replace(re, "") === "") {
        return true;
      }
    }
    return false;
  }
}
