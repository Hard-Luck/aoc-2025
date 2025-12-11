export class Polygon {
  edges: Edge[];
  constructor(edges: Edge[]) {
    this.edges = edges;
  }

  within(outerShape: Polygon): boolean {
    for (const innerEdge of this.edges) {
      const [v1, v2] = [
        innerEdge.vertex1 as [number, number],
        innerEdge.vertex2 as [number, number],
      ];
      const validV1 =
        outerShape.vertexOnPerimeter(v1) || outerShape.vertexInPolygon(v1);
      const validV2 =
        outerShape.vertexOnPerimeter(v2) || outerShape.vertexInPolygon(v2);
      if (!validV1 || !validV2) return false;

      for (const outerEdge of outerShape.edges) {
        if (innerEdge.intersects(outerEdge)) {
          return false;
        }
      }
    }

    return true;
  }

  vertexOnPerimeter(vertex: [number, number]) {
    const [a, b] = vertex;
    for (const edge of this.edges) {
      const [x1, y1] = edge.vertex1;
      const [x2, y2] = edge.vertex2;
      if (x1 === a) {
        if (b >= Math.min(y1, y2) && b <= Math.max(y1, y2)) {
          return true;
        }
      }
      if (y1 === b) {
        if (a >= Math.min(x1, x2) && a <= Math.max(x1, x2)) {
          return true;
        }
      }
    }
    return false;
  }

  vertexInPolygon(vertex: [number, number]) {
    const [px, py] = vertex;
    let count = 0;

    for (const e of this.edges) {
      const [x1, y1] = e.vertex1;
      const [x2, y2] = e.vertex2;

      if (y1 === y2 && y1 === py) {
        if (px >= Math.min(x1, x2) && px <= Math.max(x1, x2)) {
          return true;
        }
        continue;
      }

      const minY = Math.min(y1, y2);
      const maxY = Math.max(y1, y2);

      if (py > minY && py <= maxY) {
        const xIntersect = ((x2 - x1) * (py - y1)) / (y2 - y1) + x1;
        if (xIntersect > px) count++;
      }
    }

    return count % 2 === 1;
  }
}

export class Edge {
  vertex1: number[];
  vertex2: number[];
  constructor(vertex1: number[], vertex2: number[]) {
    this.vertex1 = vertex1;
    this.vertex2 = vertex2;
  }

  intersects(other: Edge): boolean {
    const [x1, y1] = this.vertex1;
    const [x2, y2] = this.vertex2;
    const [x3, y3] = other.vertex1;
    const [x4, y4] = other.vertex2;

    const thisVertical = x1 === x2;
    const otherVertical = x3 === x4;

    if (thisVertical === otherVertical) return false;

    if (thisVertical) {
      return (
        x1 > Math.min(x3, x4) &&
        x1 < Math.max(x3, x4) &&
        y3 > Math.min(y1, y2) &&
        y3 < Math.max(y1, y2)
      );
    } else {
      return (
        x3 > Math.min(x1, x2) &&
        x3 < Math.max(x1, x2) &&
        y1 > Math.min(y3, y4) &&
        y1 < Math.max(y3, y4)
      );
    }
  }
}
