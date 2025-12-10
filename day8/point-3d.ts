import { MalformedDataError } from "../utils/input-parser";

export class Point3D {
  x: number;
  y: number;
  z: number;
  constructor(coords: number[]) {
    if (coords.length !== 3) {
      throw new MalformedDataError();
    }
    this.x = coords[0];
    this.y = coords[1];
    this.z = coords[2];
  }
  static distanceBetween(a: Point3D, b: Point3D) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    return Math.sqrt(dx ** 2 + dy ** 2 + dz ** 2);
  }
}
