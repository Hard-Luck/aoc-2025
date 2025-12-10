import { describe, expect, it, vi } from "vitest";
import { CurcuitMakingElf } from "../curcuit-making-elf";

describe("CurcuitMakingElf", () => {
  describe("group", () => {
    it("groups boxed that are in the same curcuit", () => {
      const boxDistances = [
        ["a", "b", 10],
        ["b", "a", 10],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuits).toHaveLength(1);
      expect(elf.curcuits[0]).toEqual(new Set(["a", "b"]));
    });
    it("groups boxed that are in the same curcuit", () => {
      const boxDistances = [
        ["a", "b", 1],
        ["b", "a", 2],
        ["c", "d", 3],
        ["d", "c", 4],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuits).toHaveLength(2);
      console.log(elf.curcuits);

      expect(elf.curcuits).toContainEqual(new Set(["a", "b"]));
      expect(elf.curcuits).toContainEqual(new Set(["c", "d"]));
    });
    it("joins all connections when passed no limit", () => {
      const boxDistances = [
        ["162,817,812", "425,690,689", 316.90219311326956],
        ["162,817,812", "431,825,988", 321.560258738545],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuits).toHaveLength(1);
      expect(elf.curcuits[0]).toEqual(
        new Set(["425,690,689", "162,817,812", "431,825,988"])
      );
      expect(elf.lastConnection).toEqual([
        [162, 817, 812],
        [431, 825, 988],
      ]);
    });
    it("stores the last distance processed", () => {});
  });
  describe("curcuitSizes", () => {
    it("returns an array of the curcuit sizes where sub curcuits don't join", () => {
      const boxDistances = [
        ["a", "b", 10],
        ["b", "a", 10],
        ["c", "d", 10],
        ["d", "c", 10],
        ["e", "a", 10],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuitSizes).toEqual([3, 2]);
    });
    it("returns an array of the curcuit sizes where sub curcuitsjoin", () => {
      const boxDistances = [
        ["a", "b", 10],
        ["b", "a", 10],
        ["c", "d", 10],
        ["d", "c", 10],
        ["c", "a", 10],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuitSizes).toEqual([4]);
    });
    it("returns an array of the curcuit sizes", () => {
      const boxDistances = [
        ["162,817,812", "425,690,689", 316.90219311326956],
        ["162,817,812", "431,825,988", 321.560258738545],
        ["906,360,560", "805,96,715", 322.36935338211043],
        ["431,825,988", "425,690,689", 328.11888089532425],
        ["862,61,35", "984,92,344", 333.6555109690233],
        ["52,470,668", "117,168,530", 338.33858780813046],
        ["819,987,18", "941,993,340", 344.3893145845266],
        ["906,360,560", "739,650,466", 347.59890678769403],
        ["346,949,466", "425,690,689", 350.786259708102],
        ["906,360,560", "984,92,344", 352.936254867646],
      ] as [string, string, number][];
      const elf = new CurcuitMakingElf(boxDistances);
      elf.group();
      expect(elf.curcuitSizes).toEqual([5, 4, 2, 2]);
    });
  });
});
