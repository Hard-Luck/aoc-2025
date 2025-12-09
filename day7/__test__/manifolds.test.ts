import { describe, expect, it, test } from "vitest";
import {
  ManifoldParsingError,
  QuantumTachyoManifolds,
  TachyonManifolds,
} from "../manifolds";
import { Grid, OutOfBoundsError } from "../../utils/grid";

describe("TachyonManifolds", () => {
  describe("constructor", () => {
    it("throws an Error if grid isn't valid manifold", () => {
      const invalidGrid = new Grid([["12", "12"]]);
      const fn = () => new TachyonManifolds(invalidGrid);
      expect(fn).toThrowError(ManifoldParsingError);
    });
    it("finds the lighEntryPoint", () => {
      const grid = new Grid([
        [".", "S"],
        [".", "."],
      ]);
      const manifold = new TachyonManifolds(grid);
      expect(manifold.lightEntryPoint).toEqual([0, 1]);
    });
  });
  describe("state", () => {
    it("shows the current view of the manifold", () => {
      const startingState = [
        [".", "S"],
        [".", "."],
      ];
      const grid = new Grid(startingState);
      const manifold = new TachyonManifolds(grid);
      expect(manifold.state).toEqual(startingState);
    });
  });
  describe("shineBeam", () => {
    describe("straight single beem", () => {
      it("shines the beam through the manifolds", () => {
        const startingState = [
          [".", "S"],
          [".", "."],
        ];
        const expected = [
          [".", "S"],
          [".", "|"],
        ];
        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        expect(manifold.state).toEqual(expected);
      });
      it("shines the beam through many levels of the manifolds", () => {
        const startingState = [
          [".", "S"],
          [".", "."],
          [".", "."],
        ];
        const expected = [
          [".", "S"],
          [".", "|"],
          [".", "|"],
        ];
        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        expect(manifold.state).toEqual(expected);
      });
    });
    describe("splitting beam", () => {
      it("splits a beam into two", () => {
        const startingState = [
          [".", "S", "."],
          [".", ".", "."],
          [".", "^", "."],
          [".", ".", "."],
        ];
        const expected = [
          [".", "S", "."],
          [".", "|", "."],
          ["|", "^", "|"],
          ["|", ".", "|"],
        ];
        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        expect(manifold.state).toEqual(expected);
      });
      it("handles splitting a beam on the perimeter", () => {
        const startingState = [
          [".", "S", "."],
          [".", ".", "."],
          [".", "^", "."],
          ["^", ".", "."],
          [".", ".", "."],
        ];
        const expected = [
          [".", "S", "."],
          [".", "|", "."],
          ["|", "^", "|"],
          ["^", "|", "|"],
          [".", "|", "|"],
        ];
        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        expect(manifold.state).toEqual(expected);
      });
      it("handles overlapping splits", () => {
        const startingState = [
          [".", "S", "."],
          [".", ".", "."],
          [".", "^", "."],
          ["^", ".", "^"],
          [".", ".", "."],
        ];
        const expected = [
          [".", "S", "."],
          [".", "|", "."],
          ["|", "^", "|"],
          ["^", "|", "^"],
          [".", "|", "."],
        ];
        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        expect(manifold.state).toEqual(expected);
      });
      it("tracks howmany times a beam has split", () => {
        const startingState = [
          [".", "S", "."],
          [".", ".", "."],
          [".", "^", "."],
          [".", ".", "."],
        ];

        const grid = new Grid(startingState);
        const manifold = new TachyonManifolds(grid);
        manifold.shineBeam();
        const timeSplit = manifold.lightSplitCount;
        expect(timeSplit).toBe(1);
      });
    });
  });
});

describe("QuantumTachynonManifolds", () => {
  describe("getQuantumPathsFrom", () => {
    it("counts a path for a single unobstructed beam", () => {
      const startingState = [
        [".", "S", "."],
        [".", ".", "."],
        [".", ".", "."],
        [".", ".", "."],
      ];
      const grid = new Grid(startingState);
      const quantumManifold = new QuantumTachyoManifolds(grid);
      const paths = quantumManifold.getQuantumPathsFrom(0, 1);
      expect(paths).toBe(1);
    });
    it("counts the paths for a split beam", () => {
      const startingState = [
        [".", "S", "."],
        [".", ".", "."],
        [".", "^", "."],
        [".", ".", "."],
      ];
      const grid = new Grid(startingState);
      const quantumManifold = new QuantumTachyoManifolds(grid);
      const paths = quantumManifold.getQuantumPathsFrom(0, 1);
      expect(paths).toBe(2);
    });
    it("throws an error if trying to start a beam from Out of Bounds", () => {
      const startingState = [
        [".", "S", "."],
        [".", ".", "."],
        [".", "^", "."],
        [".", ".", "."],
      ];
      const grid = new Grid(startingState);
      const quantumManifold = new QuantumTachyoManifolds(grid);
      const fn = () => quantumManifold.getQuantumPathsFrom(0, 100);
      expect(fn).toThrowError(OutOfBoundsError);
    });
  });
});
