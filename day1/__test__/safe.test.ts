import { describe, it, expect } from "vitest";
import { Safe } from "../safe";

describe("Safe", () => {
  describe("constructor", () => {
    it("should initialize with position 50", () => {
      const safe = new Safe();
      expect(safe.currentPosition).toBe(50);
    });
  });
  describe("rotate", () => {
    it.each([
      [-10, 40],
      [0, 50],
      [25, 75],
    ])("rotating by %d results in position %d", (input, expected) => {
      const safe = new Safe();
      safe.rotate(input);
      expect(safe.currentPosition).toBe(expected);
    });
  });
  it("should overflow back to 0 when reaching 100", () => {
    const safe = new Safe();
    safe.rotate(50);
    expect(safe.currentPosition).toBe(0);
  });
  it("should cycle back to 99 when turning past zero", () => {
    const safe = new Safe();
    safe.rotate(-51);
    expect(safe.currentPosition).toBe(99);
  });
  it("should handle multiple full rotations", () => {
    const safe = new Safe();
    safe.rotate(-5051);
    expect(safe.currentPosition).toBe(99);
  });
});
