import { Lights } from "./ButtonPressingElf";

export class LightBox implements Lights {
  length: number;
  private lightBin: number = 0;
  constructor(initialState: string);
  constructor(length: number);
  constructor(id: string | number) {
    if (typeof id === "string") {
      this.lightBin = parseInt(id, 2);
      this.length = id.length;
    } else {
      this.length = id;
    }
  }
  flickSwitch(switchNumber: number): void {
    if (switchNumber >= this.length || switchNumber < 0) {
      throw new NonExistantSwitchError();
    }
    const bit = 1 << (this.length - switchNumber - 1);
    this.lightBin ^= bit;
  }
  get lights() {
    return this.lightBin.toString(2).padStart(this.length, "0");
  }
}

export class NonExistantSwitchError extends Error {
  constructor() {
    super("The switch you have tried to flick doesn't exist");
  }
}
