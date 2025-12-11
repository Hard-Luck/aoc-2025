import { MalformedDataError } from "../utils/input-parser";
import { Edge, Polygon } from "./polygon";
type TileLocation = [number, number];
export class FloorPlan {
  tileLocations: TileLocation[];
  redAndGreenTiles: Polygon | null;
  constructor(tileLocations: string[][]) {
    const parsedLocations = this.validateAndParse(tileLocations);
    this.tileLocations = parsedLocations;
    this.redAndGreenTiles = null;
  }
  static tilesNeededToCover(tile1: TileLocation, tile2: TileLocation) {
    return (
      (Math.abs(tile1[1] - tile2[1]) + 1) * (Math.abs(tile1[0] - tile2[0]) + 1)
    );
  }
  toPolygon() {
    const edges: Edge[] = [];
    for (let i = 0; i < this.tileLocations.length; i++) {
      const v1 = this.tileLocations[i];
      const v2 = this.tileLocations[(i + 1) % this.tileLocations.length];
      const edge = new Edge([v1[0], v1[1]], [v2[0], v2[1]]);
      edges.push(edge);
    }
    this.redAndGreenTiles = new Polygon(edges);
  }
  findBiggestPossible() {
    let biggest = -1;
    for (const a of this.tileLocations) {
      for (const b of this.tileLocations) {
        const tilesNeeded = FloorPlan.tilesNeededToCover(a, b);
        biggest = Math.max(tilesNeeded, biggest);
      }
    }
    return biggest;
  }
  findBiggestThatFits() {
    let biggest = -1;
    for (const a of this.tileLocations) {
      for (const b of this.tileLocations) {
        if (a === b) continue;
        const tilesNeeded = FloorPlan.tilesNeededToCover(a, b);
        if (tilesNeeded > biggest) {
          const tiledRectangle = FloorPlan.makePolygonFrom2(a, b);
          if (tiledRectangle.within(this.redAndGreenTiles!)) {
            biggest = tilesNeeded;
          }
        }
      }
    }
    return biggest;
  }
  private static makePolygonFrom2(a: TileLocation, b: TileLocation) {
    const locations = [
      [a[0], a[1]],
      [b[0], a[1]],
      [b[0], b[1]],
      [a[0], b[1]],
    ];
    const edges: Edge[] = [];
    for (let i = 0; i < locations.length; i++) {
      const v1 = locations[i];
      const v2 = locations[(i + 1) % locations.length];
      const edge = new Edge([v1[0], v1[1]], [v2[0], v2[1]]);
      edges.push(edge);
    }
    return new Polygon(edges);
  }
  private validateAndParse(tileLocations: string[][]) {
    return tileLocations.map((l) => {
      if (l.length !== 2) {
        throw new MalformedDataError();
      }
      return l.map(Number) as TileLocation;
    });
  }
}
