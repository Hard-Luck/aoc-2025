import { describe, expect, it, vi } from "vitest";
import { Grid, OutOfBoundsError } from "..";

describe("Grid", () => {
  describe("inBounds", () => {
    const cells = [
      [1, 2],
      [3, 4],
    ];
    it("returns true for coordinates in the grid", () => {
      const grid = new Grid(cells);
      const validCoords = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ] as const;
      validCoords.forEach(([y, x]) => {
        const isInBounds = grid.inBounds(y, x);
        expect(isInBounds).toBe(true);
      });
    });
    it("returns false for negative ordinates", () => {
      const grid = new Grid(cells);
      const validCoords = [
        [-1, 0],
        [0, -1],
        [-1, -1],
      ] as const;
      validCoords.forEach(([y, x]) => {
        const isInBounds = grid.inBounds(y, x);
        expect(isInBounds).toBe(false);
      });
    });
    it("returns false for coordinates that are outside of the grid", () => {
      const grid = new Grid(cells);
      const validCoords = [
        [2, 0],
        [0, 2],
        [2, 2],
        [0, 20],
        [3, 3],
      ] as const;
      validCoords.forEach(([y, x]) => {
        const isInBounds = grid.inBounds(y, x);
        expect(isInBounds).toBe(false);
      });
    });
  });
  describe("findNeigbours", () => {
    const cells = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    it("returns all 8 neighbours for a central cell", () => {
      const grid = new Grid(cells);
      const expectedNeighbourCoords = [
        [0, 0],
        [0, 1],
        [0, 2],
        [1, 0],
        [1, 2],
        [2, 0],
        [2, 1],
        [2, 2],
      ];
      const neighbourCoords = grid.findNeighbours(1, 1);

      expect(neighbourCoords).toHaveLength(8);

      expectedNeighbourCoords.forEach((expected) => {
        expect(neighbourCoords).toContainEqual(expected);
      });
    });
    it.each([
      [
        0,
        0,
        [
          [0, 1],
          [1, 0],
          [1, 1],
        ],
      ],
      [
        0,
        2,
        [
          [0, 1],
          [1, 1],
          [1, 2],
        ],
      ],
      [
        2,
        0,
        [
          [1, 0],
          [1, 1],
          [2, 1],
        ],
      ],
      [
        2,
        2,
        [
          [1, 1],
          [1, 2],
          [2, 1],
        ],
      ],
    ])(
      "corner cell %i,%i has correct neighbours",
      (y, x, expectedNeighbourCoords) => {
        const grid = new Grid(cells);

        const neighbourCoords = grid.findNeighbours(y, x);

        expect(neighbourCoords).toHaveLength(3);

        expectedNeighbourCoords.forEach((expected) => {
          expect(neighbourCoords).toContainEqual(expected);
        });
      }
    );
    it.each([
      [
        0,
        1,
        [
          [0, 0],
          [0, 2],
          [1, 0],
          [1, 1],
          [1, 2],
        ],
      ],
      [
        1,
        0,
        [
          [0, 0],
          [0, 1],
          [1, 1],
          [2, 0],
          [2, 1],
        ],
      ],
      [
        1,
        2,
        [
          [0, 1],
          [0, 2],
          [1, 1],
          [2, 1],
          [2, 2],
        ],
      ],
      [
        2,
        1,
        [
          [1, 0],
          [1, 1],
          [1, 2],
          [2, 0],
          [2, 2],
        ],
      ],
    ])(
      "edge cell %i,%i has correct neighbours",
      (y, x, expectedNeighbourCoords) => {
        const grid = new Grid(cells);

        const neighbourCoords = grid.findNeighbours(y, x);

        expect(neighbourCoords).toHaveLength(5);

        expectedNeighbourCoords.forEach((expected) => {
          expect(neighbourCoords).toContainEqual(expected);
        });
      }
    );
    it("throws an error if trying to get neighbours for a cell outside of the grid", () => {
      const grid = new Grid(cells);

      expect(() => grid.findNeighbours(-1, -1)).toThrowError(OutOfBoundsError);
    });
  });
  describe("valueAt", () => {
    const cells = [
      [42, 88],
      [55, 28],
    ];
    it("returns the value from the grid", () => {
      const grid = new Grid(cells);
      const tests = [
        { y: 0, x: 0, expected: 42 },
        { y: 0, x: 1, expected: 88 },
        { y: 1, x: 0, expected: 55 },
        { y: 1, x: 1, expected: 28 },
      ];
      tests.forEach(({ y, x, expected }) => {
        const value = grid.valueAt(y, x);
        expect(value).toBe(expected);
      });
    });
    it("throws an error when trying to get a value from out of bounds cell", () => {
      const grid = new Grid(cells);
      expect(() => grid.valueAt(-10, 10)).toThrowError(OutOfBoundsError);
    });
  });
  describe("setValueAt", () => {
    const cells = [
      [1, 2],
      [3, 4],
    ];
    it("sets the value at a given cell", () => {
      const grid = new Grid(cells);
      grid.setValueAt(0, 0, 99);
      grid.setValueAt(1, 1, 11);
      const expected = [
        [99, 2],
        [3, 11],
      ];
      expect(grid.state).toEqual(expected);
    });
  });
  describe("forEachCell", () => {
    const cells = [
      [1, 2],
      [3, 4],
    ];
    it("calls a fuction for each cell of the grid", () => {
      const mockFn = vi.fn();
      const grid = new Grid(cells);
      grid.forEachCell(mockFn);
      expect(mockFn).toHaveBeenCalledTimes(4);
      expect(mockFn).toHaveBeenCalledWith(1);
      expect(mockFn).toHaveBeenCalledWith(2);
      expect(mockFn).toHaveBeenCalledWith(3);
      expect(mockFn).toHaveBeenCalledWith(4);
    });
  });
  describe("findFirst", () => {
    it("finds the first occurance in grid, scanning rows then columns", () => {
      const cells = [
        [1, 2],
        [2, 2],
      ];
      const grid = new Grid(cells);
      const firstTwo = grid.findFirst(2);
      expect(firstTwo).toEqual([0, 1]);
    });
    it("returns [-1,-1] if no match", () => {
      const cells = [
        [1, 2],
        [2, 2],
      ];
      const grid = new Grid(cells);
      const firstTwo = grid.findFirst(3);
      expect(firstTwo).toEqual([-1, -1]);
    });
  });
});

describe("OutOfBoundsError", () => {
  it("throws with message 'Out of bounds'", () => {
    const fn = () => {
      throw new OutOfBoundsError();
    };

    expect(fn).toThrowError(OutOfBoundsError);
    expect(fn).toThrow("Out of bounds");
  });
});
