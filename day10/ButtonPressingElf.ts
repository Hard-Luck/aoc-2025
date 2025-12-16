import { LightBox } from "./lightbox";
import { ButtonCombo } from "./manual-reader";
import Heap from "heap-js";

export interface Lights {
  flickSwitch: (x: number) => void;
  lights: string;
}
export class ButtonPressingElf {
  lightBox: Lights;
  private workingState: string;
  constructor(lightBox: Lights, workingState: string) {
    this.lightBox = lightBox;
    this.workingState = workingState;
  }
  pressButtonCombination([x, y]: number[]) {
    this.lightBox.flickSwitch(x);
    this.lightBox.flickSwitch(y);
  }
  inWorkingOrder() {
    return this.workingState === this.lightBox.lights;
  }

  findLeastClicksToSetCorrectly(buttonsCombos: ButtonCombo[]) {
    const q = new Heap<[ButtonCombo, Lights, number]>((a, b) => a[2] - b[2]);
    buttonsCombos.forEach((c) => {
      q.push([c, this.lightBox, 0]);
    });
    while (q.length) {
      const current = q.pop() as [ButtonCombo, Lights, number];
      const [combo, light, clicks] = current;
      const currentLight = light.lights;
      const newLight = new LightBox(currentLight);
      for (const c of combo) {
        newLight.flickSwitch(c);
      }
      if (newLight.lights === this.workingState) {
        return clicks + 1;
      }
      for (const combo of buttonsCombos) {
        q.push([combo, newLight, clicks + 1]);
      }
    }
  }
}
