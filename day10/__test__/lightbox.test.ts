import { expect, describe, it, test } from "vitest";
import { LightBox, NonExistantSwitchError } from "../lightbox";

describe("Lightbox", () => {
  describe("constructor", () => {
    it("has lights corresponding to length defaulted to off", () => {
      const lightbox = new LightBox(5);
      expect(lightbox).toHaveLength(5);
      expect(lightbox.lights).toBe("00000");
    });
    it("can be initialised with string representation of a light", () => {
      const lightbox = new LightBox("00000");
      expect(lightbox).toHaveLength(5);
      expect(lightbox.lights).toBe("00000");
    });
  });
  describe("flickSwitch", () => {
    it("switches the correct lightswitch", () => {
      const lightbox = new LightBox(5);
      lightbox.flickSwitch(0);
      expect(lightbox.lights).toBe("10000");
    });
    test("multiple switched can be turned on", () => {
      const lightbox = new LightBox(5);
      lightbox.flickSwitch(0);
      lightbox.flickSwitch(1);
      lightbox.flickSwitch(2);
      lightbox.flickSwitch(3);
      lightbox.flickSwitch(4);
      expect(lightbox.lights).toBe("11111");
    });
    it("switchs lights off", () => {
      const lightbox = new LightBox(5);
      lightbox.flickSwitch(0);
      lightbox.flickSwitch(0);
      expect(lightbox.lights).toBe("00000");
      lightbox.flickSwitch(1);
      lightbox.flickSwitch(2);
      lightbox.flickSwitch(3);
      lightbox.flickSwitch(1);
      lightbox.flickSwitch(2);
      lightbox.flickSwitch(3);
      expect(lightbox.lights).toBe("00000");
    });
    it("throws an error if attemting to flick a switch that is out of range", () => {
      const lightbox = new LightBox(5);
      const fn = () => lightbox.flickSwitch(8);
      const fn2 = () => lightbox.flickSwitch(-1);
      expect(fn).toThrowError(NonExistantSwitchError);
      expect(fn2).toThrowError(NonExistantSwitchError);
    });
  });
});
