import { describe, expect, it } from "vitest";
import { ManualReader } from "../manual-reader";

describe("ManualReader", () => {
  it("parses light from a line", () => {
    const reader = new ManualReader(["[.##.]"]);
    const line = reader.getline(1);
    const light = line[0];
    expect(light).toBe("0110");
  });
  it("parses combos from manual line", () => {
    const reader = new ManualReader(["[.##.] (1) (1,3)"]);
    const line = reader.getline(1);
    const buttons = line[1];
    expect(buttons).toEqual([[1], [1, 3]]);
  });
  it("parses joltages from manual line", () => {
    const reader = new ManualReader(["[.##.] (0) (1) {1,3}"]);
    const line = reader.getline(1);
    const buttons = line[2];
    expect(buttons).toEqual([1, 3]);
  });
});
