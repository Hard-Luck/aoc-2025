import { describe, expect, it } from "vitest";
import { Edge, Polygon } from "../polygon";

describe("Polygon", () => {
  describe("within", () => {
    it("returns true when a shape sits inside outer shape", () => {
      const smallSquare = createSquare(2, 2, 2);
      const bigOuterSquare = createSquare(1, 1, 10);
      const sitsWithin = smallSquare.within(bigOuterSquare);
      expect(sitsWithin).toBe(true);
    });
    it("returns false when a overlaps outershape", () => {
      const leftSquareBottom = new Edge([0, 0], [2, 0]);
      const leftSquareRight = new Edge([2, 0], [2, 2]);
      const leftSquareLeft = new Edge([2, 2], [0, 2]);
      const leftSquareTop = new Edge([0, 2], [0, 0]);
      const leftSquare = new Polygon([
        leftSquareBottom,
        leftSquareLeft,
        leftSquareTop,
        leftSquareRight,
      ]);
      const rightSquareBottom = new Edge([1, 0], [3, 0]);
      const rightSquareRight = new Edge([3, 0], [3, 3]);
      const rightSquareTop = new Edge([3, 3], [1, 3]);
      const rightSquareLeft = new Edge([1, 3], [1, 0]);
      const rightSquare = new Polygon([
        rightSquareBottom,
        rightSquareLeft,
        rightSquareTop,
        rightSquareRight,
      ]);
      const sitsWithin = leftSquare.within(rightSquare);
      expect(sitsWithin).toBe(false);
    });
    it("returns true when shape is the same shape", () => {
      const squareBottom = new Edge([1, 0], [3, 0]);
      const squareRight = new Edge([3, 0], [3, 3]);
      const squareTop = new Edge([3, 3], [1, 3]);
      const squareLeft = new Edge([1, 3], [1, 0]);
      const square = new Polygon([
        squareBottom,
        squareLeft,
        squareTop,
        squareRight,
      ]);
      const sitsWithin = square.within(square);
      expect(sitsWithin).toBe(true);
    });
    it("returns false when shape is completely outside (disjoint)", () => {
      // A square at 0,0
      const inner = createSquare(0, 0, 10);
      // A square far away at 100,100
      const outer = createSquare(100, 100, 10);

      expect(inner.within(outer)).toBe(false);
    });

    it("returns true when shape shares one edge (touching internally)", () => {
      // Outer: 0,0 to 10,10
      const outer = createSquare(0, 0, 10);
      // Inner: 0,0 to 5,10 (Shares the left wall and top/bottom corners)
      const inner = new Polygon([
        new Edge([0, 0], [5, 0]),
        new Edge([5, 0], [5, 10]),
        new Edge([5, 10], [0, 10]),
        new Edge([0, 10], [0, 0]),
      ]);

      expect(inner.within(outer)).toBe(true);
    });

    it("returns false when shape touches from outside", () => {
      // Outer: 0,0 to 10,10
      const outer = createSquare(0, 0, 10);
      // Inner: 10,0 to 20,10 (Touches the right wall of outer)
      const inner = createSquare(10, 0, 10);

      expect(inner.within(outer)).toBe(false);
    });
  });
  describe("vertexOnPerimeter", () => {
    it("returns true for a point on the perimeter of a shape", () => {
      const shape = createSquare(0, 0, 10);
      const pointsOnPeremeter = [
        [0, 0],
        [0, 1],
        [7, 0],
      ] as [number, number][];
      pointsOnPeremeter.forEach((point) => {
        expect(shape.vertexOnPerimeter(point)).toBe(true);
      });
    });
    it("returns false for a point outside the shape", () => {
      const shape = createSquare(0, 0, 10);
      const pointsOnPeremeter = [
        [1000, 1000],
        [0, 1000],
        [700, 0],
      ] as [number, number][];
      pointsOnPeremeter.forEach((point) => {
        expect(shape.vertexOnPerimeter(point)).toBe(false);
      });
    });
  });
  describe("vertexInPolygon", () => {
    it("returns true for a point inside a shape", () => {
      const shape = createSquare(1, 1, 10);
      const pointsInSquare = [
        [2, 2],
        [3, 4],
        [7, 7],
      ] as [number, number][];
      pointsInSquare.forEach((point) => {
        expect(shape.vertexInPolygon(point)).toBe(true);
      });
    });
    it("returns false for a point outside the shape", () => {
      const shape = createSquare(1, 1, 10);
      const pointsOnPeremeter = [
        [1000, 1000],
        [0, 1000],
        [700, 0],
      ] as [number, number][];
      pointsOnPeremeter.forEach((point) => {
        expect(shape.vertexInPolygon(point)).toBe(false);
      });
    });
  });
});

describe("Edge", () => {
  describe("intersects", () => {
    it("returns false for edges are parallel", () => {
      const edge = new Edge([0, 1], [0, 2]);
      const parallelEdge = new Edge([1, 1], [1, 2]);
      const doesIntersect = edge.intersects(parallelEdge);
      expect(doesIntersect).toBe(false);
    });
    it("returns false for lines that are coincident", () => {
      const edge = new Edge([0, 1], [0, 2]);
      const coincidentEdge = new Edge([0, 1], [0, 2]);
      const doesIntersect = edge.intersects(coincidentEdge);
      expect(doesIntersect).toBe(false);
      const edge2 = new Edge([0, 1], [0, 5]);
      const coincident2 = new Edge([0, 1], [0, 3]);
      const doesIntersect2 = edge2.intersects(coincident2);
      expect(doesIntersect2).toBe(false);
    });
    it("returns true for a line that crosses", () => {
      const edge = new Edge([5, 1], [5, 5]);
      const perpendicular = new Edge([1, 3], [8, 3]);
      const doesIntersect = edge.intersects(perpendicular);
      expect(doesIntersect).toBe(true);
    });
    it("returns true for lines that meet at endpoints", () => {});
  });
});

// Helper to make your tests more readable
function createSquare(x: number, y: number, size: number) {
  return new Polygon([
    new Edge([x, y], [x + size, y]),
    new Edge([x + size, y], [x + size, y + size]),
    new Edge([x + size, y + size], [x, y + size]),
    new Edge([x, y + size], [x, y]),
  ]);
}
