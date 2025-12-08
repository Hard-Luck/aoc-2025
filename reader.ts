import { readFileSync } from "fs";

class Reader {
  day: string | number;

  constructor(day: string | number) {
    if (!day) throw new Error("must pass a day");
    this.day = day;
  }
  read(): string {
    return readFileSync(`${__dirname}/day${this.day}/input.txt`, "utf-8");
  }
  readt(): string {
    return readFileSync(`${__dirname}/day${this.day}/test.txt`, "utf-8");
  }
}

export default Reader;
