import { describe, expect, it } from "vitest";
import { FloorPlan } from "../floorplan";
import { MalformedDataError } from "../../utils/input-parser";
import { Edge, Polygon } from "../polygon";

describe("TileAnalyser", () => {
  describe("constructor", () => {
    it("parsed the tile locations to numbers", () => {
      const tileLocations = [
        ["1", "2"],
        ["3", "4"],
      ];
      const floorPlan = new FloorPlan(tileLocations);
      expect(floorPlan.tileLocations).toEqual([
        [1, 2],
        [3, 4],
      ]);
    });
    it("throws if locations are malformed", () => {
      const tileLocations = [["1", "2"], ["3"]];
      const fn = () => new FloorPlan(tileLocations);
      expect(fn).toThrowError(MalformedDataError);
    });
  });
  describe("STATIC - tilesNeededToCover", () => {
    it("returns the floor covered for a singel tile", () => {
      const tilesNeeded = FloorPlan.tilesNeededToCover([1, 1], [1, 1]);
      expect(tilesNeeded).toBe(1);
    });
    it("calculates for a single row of tiles", () => {
      const tilesNeeded = FloorPlan.tilesNeededToCover([1, 1], [1, 5]);
      expect(tilesNeeded).toBe(5);
    });
    it("calculates for a single column of tiles", () => {
      const tilesNeeded = FloorPlan.tilesNeededToCover([2, 1], [3, 1]);
      expect(tilesNeeded).toBe(2);
    });
    it("calculates area for area spanning multiple rows and columns", () => {
      const tilesNeeded = FloorPlan.tilesNeededToCover([5, 5], [7, 7]);
      expect(tilesNeeded).toBe(9);
    });
  });
  describe("findBiggestPossible", () => {
    it("finds biggest when there is just one possiblitily", () => {
      const tileLocations = [["1", "2"]];
      const floorPlan = new FloorPlan(tileLocations);
      expect(floorPlan.findBiggestPossible()).toBe(1);
    });
    it("finds biggest given a pair of tiles", () => {
      const tileLocations = [
        ["1", "2"],
        ["1", "3"],
      ];
      const floorPlan = new FloorPlan(tileLocations);
      expect(floorPlan.findBiggestPossible()).toBe(2);
    });
    it("finds the biggest out of multiple combinations", () => {
      const tileLocations = [
        ["0", "0"],
        ["1", "3"],
        ["15", "4"],
        ["4", "5"],
        ["3", "6"],
        ["2", "7"],
        ["99", "99"],
      ];
      const floorPlan = new FloorPlan(tileLocations);
      expect(floorPlan.findBiggestPossible()).toBe(10000);
    });
  });
  describe("toPolygon", () => {
    it("creates a polygon from the tile locations", () => {
      const tileLocations = [
        ["0", "0"],
        ["0", "4"],
        ["4", "4"],
        ["4", "0"],
      ];
      const edge1 = new Edge([0, 0], [0, 4]);
      const edge2 = new Edge([0, 4], [4, 4]);
      const edge3 = new Edge([4, 4], [4, 0]);
      const edge4 = new Edge([4, 0], [0, 0]);
      const floorPlan = new FloorPlan(tileLocations);
      floorPlan.toPolygon();
      expect(floorPlan.redAndGreenTiles).toEqual(
        new Polygon([edge1, edge2, edge3, edge4])
      );
    });
  });
});
