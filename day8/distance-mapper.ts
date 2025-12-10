import { Point3D } from "./point-3d";

export class DistanceMapper {
  points: Point3D[];
  allDistances: [string, string, number][] = [];
  closestSorted: [string, string, number][] = [];
  constructor(points: Point3D[]) {
    this.points = points;
    this.calculateDistances();
  }
  private calculateDistances() {
    for (let i = 0; i < this.points.length - 1; i++) {
      for (let j = i + 1; j < this.points.length; j++) {
        this.allDistances.push([
          this.createTag(this.points[i]),
          this.createTag(this.points[j]),
          Point3D.distanceBetween(this.points[i], this.points[j]),
        ]);
      }
    }
    this.allDistances.sort((a, b) => a[2] - b[2]);
  }
  private createTag(point: Point3D) {
    return `${point.x},${point.y},${point.z}`;
  }
}
