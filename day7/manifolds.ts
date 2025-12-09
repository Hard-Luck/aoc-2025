import { Grid, OutOfBoundsError } from "../utils/grid";
import { MalformedDataError } from "../utils/input-parser";

const VALID_MANIFOLD_ENTRY = ["S", "|", "^", "."] as const;
type ManifoldEntry = (typeof VALID_MANIFOLD_ENTRY)[number];

export class TachyonManifolds {
  protected readonly grid: Grid<ManifoldEntry>;
  protected splittersHit = new Set<string>();
  lightEntryPoint: number[];
  constructor(raw: Grid<string>) {
    this.grid = TachyonManifolds.validateAndNarrow(raw);
    this.lightEntryPoint = raw.findFirst("S");
  }
  get state() {
    return this.grid.state;
  }
  shineBeam() {
    const current = this.directlyBeneath(this.lightEntryPoint);
    const activeBeams = [current];
    while (activeBeams.length) {
      const [y, x] = activeBeams.pop() as number[];
      if (this.isSplitter(y, x)) {
        if (this.splittersHit.has(this.seriealiseSplitterCoords(y, x))) {
          continue;
        }
        this.splittersHit.add(this.seriealiseSplitterCoords(y, x));
        const beams = this.split(y, x);
        activeBeams.push(...beams);
      } else {
        this.grid.setValueAt(y, x, "|");
        const [ny, nx] = this.directlyBeneath([y, x]);
        if (this.grid.inBounds(ny, nx)) {
          activeBeams.push([ny, nx]);
        }
      }
    }
  }
  get lightSplitCount() {
    return this.splittersHit.size;
  }
  protected seriealiseSplitterCoords(y: number, x: number) {
    return `${y}:${x}`;
  }
  protected static validateAndNarrow(raw: Grid<string>): Grid<ManifoldEntry> {
    raw.forEachCell((cell) => {
      if (!VALID_MANIFOLD_ENTRY.includes(cell as ManifoldEntry)) {
        console.log(cell);
        throw new ManifoldParsingError();
      }
    });

    return raw as Grid<ManifoldEntry>;
  }
  protected split(y: number, x: number) {
    const newBeams = [
      [y, x - 1],
      [y, x + 1],
    ];
    return newBeams.filter(([by, bx]) => this.grid.inBounds(by, bx));
  }
  protected directlyBeneath([y, x]: number[]) {
    return [y + 1, x];
  }
  protected isSplitter(y: number, x: number) {
    return this.grid.valueAt(y, x) === "^";
  }
}

export class ManifoldParsingError extends Error {
  constructor() {
    super(
      `Unable to parse Manifold, unknown element not in "${VALID_MANIFOLD_ENTRY.join(
        ", "
      )}"`
    );
  }
}

export class QuantumTachyoManifolds extends TachyonManifolds {
  private quantumCache: Record<string, number> = {};
  constructor(grid: Grid<string>) {
    super(grid);
  }
  getQuantumPathsFrom(y: number, x: number) {
    if (!this.grid.inBounds(y, x)) {
      throw new OutOfBoundsError();
    }
    let [ny, nx] = this.directlyBeneath([y, x]);
    do {
      if (!this.grid.inBounds(ny, nx)) {
        return 1;
      }
      if (this.grid.valueAt(ny, nx) === "^") {
        const splitterLable = this.seriealiseSplitterCoords(ny, nx);
        if (this.quantumCache[splitterLable]) {
          return this.quantumCache[splitterLable];
        }
        let total = 0;
        const newBeams = this.split(ny, nx);
        for (const beam of newBeams) {
          total += this.getQuantumPathsFrom(beam[0], beam[1]);
        }
        this.quantumCache[splitterLable] = total;
        return total;
      }
      [ny, nx] = this.directlyBeneath([ny, nx]);
    } while (true);
  }
}
