import { describe, expect, it, vi } from "vitest";
import { ButtonPressingElf, Lights } from "../ButtonPressingElf";
import { LightBox } from "../lightbox";
import { ManualReader } from "../manual-reader";

describe("ButtonPressingElf", () => {
  describe("pressButtonCombination", () => {
    it("flicks the switched for all buttons in a combination", () => {
      const switches: Lights = {
        flickSwitch: vi.fn(),
        lights: "",
      };
      const testElf = new ButtonPressingElf(switches, "");
      testElf.pressButtonCombination([0, 1]);
      expect(switches.flickSwitch).toHaveBeenCalledTimes(2);
      expect(switches.flickSwitch).toHaveBeenNthCalledWith(1, 0);
      expect(switches.flickSwitch).toHaveBeenNthCalledWith(2, 1);
    });
  });
  describe("inWorkingOrder", () => {
    it("checks if the lights are in the desired state", () => {
      const switches: Lights = {
        flickSwitch: vi.fn(),
        lights: "10001",
      };
      const testElf = new ButtonPressingElf(switches, "10001");
      expect(testElf.inWorkingOrder()).toBe(true);
    });
    it("checks if the lights are not in the desired state", () => {
      const switches: Lights = {
        flickSwitch: vi.fn(),
        lights: "1000",
      };
      const testElf = new ButtonPressingElf(switches, "10001");
      expect(testElf.inWorkingOrder()).toBe(false);
    });
  });
  describe("leastClicksToSetCorrectly", () => {
    it("finds single click solution", () => {
      const lightBox = new LightBox(3);
      const manual = new ManualReader(["### (0) (1) (2) (0,1,2)"]);
      const elf = new ButtonPressingElf(lightBox, manual.getline(1)[0]);
      expect(elf.findLeastClicksToSetCorrectly(manual.getline(1)[1])).toBe(1);
    });
    it("finds solution that requires 2 clicks", () => {
      const lightBox = new LightBox(3);
      const manual = new ManualReader(["### (0) (1) (1,2) (2)"]);
      const elf = new ButtonPressingElf(lightBox, manual.getline(1)[0]);
      expect(elf.findLeastClicksToSetCorrectly(manual.getline(1)[1])).toBe(2);
    });
  });
});
