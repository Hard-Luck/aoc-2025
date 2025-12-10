import { describe, expect, it } from "vitest";
import { Point3D } from "../point-3d";
import { DistanceMapper } from "../distance-mapper";

describe("DistanceMapper", () => {
  it("calculates the distances between every point", () => {
    const point1 = new Point3D([0, 0, 0]);
    const point2 = new Point3D([0, 6, 8]);
    const distanceMapper = new DistanceMapper([point1, point2]);
    const expected: [string, string, number][] = [["0,0,0", "0,6,8", 10]];
    expect(distanceMapper.allDistances).toEqual(expected);
  });
  it("keeps track of the closest to each point", () => {
    const point1 = new Point3D([0, 0, 0]);
    const point2 = new Point3D([0, 3, 4]);
    const point3 = new Point3D([0, 9, 12]);
    const distanceMapper = new DistanceMapper([point1, point2, point3]);
    const expected = [
      ["0,0,0", "0,3,4", 5],
      ["0,3,4", "0,9,12", 10],
      ["0,0,0", "0,9,12", 15],
    ];
    expect(distanceMapper.allDistances).toEqual(expected);
  });
});
