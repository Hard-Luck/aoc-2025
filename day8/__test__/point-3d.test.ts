import { describe, expect, it, test } from "vitest";
import { Point3D } from "../point-3d";
import { MalformedDataError } from "../../utils/input-parser";

describe("Point3D", () => {
  describe("costructor", () => {
    it("assigns values and has them accesible on x,y, and z getters", () => {
      const coords = [0, 1, 2];
      const point = new Point3D(coords);
      const x = point.x;
      const y = point.y;
      const z = point.z;
      expect([x, y, z]).toEqual(coords);
    });
    it("throws an error if data isn't correct format", () => {
      const invalidCoords = [0, 1];
      const fn = () => new Point3D(invalidCoords);
      expect(fn).toThrowError(MalformedDataError);
    });
  });
  describe("Static:", () => {
    describe("distanceBetween", () => {
      test("values that are the same", () => {
        const coords1 = [0, 0, 0];
        const coords2 = [0, 0, 0];
        const point1 = new Point3D(coords1);
        const point2 = new Point3D(coords2);
        const distance1 = Point3D.distanceBetween(point1, point2);
        expect(distance1).toBe(0);
      });
      test("values that only differ on one axis", () => {
        const coords1 = [0, 0, 0];
        const coords2 = [0, 0, 1];
        const coords3 = [0, 0, 10];
        const point1 = new Point3D(coords1);
        const point2 = new Point3D(coords2);
        const point3 = new Point3D(coords3);
        const distance1 = Point3D.distanceBetween(point1, point2);
        const distance2 = Point3D.distanceBetween(point2, point3);
        expect(distance1).toBe(1);
        expect(distance2).toBe(9);
      });
      test("values that differ on two axis", () => {
        const coords1 = [0, 4, 3];
        const coords2 = [0, 0, 0];
        const point1 = new Point3D(coords1);
        const point2 = new Point3D(coords2);
        const distance1 = Point3D.distanceBetween(point1, point2);
        expect(distance1).toBe(5);
      });
      test("values that differ on all axis", () => {
        const coords1 = [1, 4, 4];
        const coords2 = [3, 6, 5]; // difference of 2,2,1 when squared is 4,4,1 == 9 == 3^2
        const point1 = new Point3D(coords1);
        const point2 = new Point3D(coords2);
        const distance1 = Point3D.distanceBetween(point1, point2);
        expect(distance1).toBe(3);
      });
    });
  });
});
