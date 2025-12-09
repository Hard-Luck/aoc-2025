export class Grid<T> {
  private data: T[][];
  constructor(data: T[][]) {
    this.data = data;
  }
  get state() {
    return structuredClone(this.data);
  }
  inBounds(y: number, x: number): boolean {
    return y >= 0 && y < this.data.length && x >= 0 && x < this.data[0].length;
  }
  findNeighbours(y: number, x: number) {
    if (!this.inBounds(y, x)) {
      throw new OutOfBoundsError();
    }
    const neighbourCoords: [number, number][] = [];
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (i === 0 && j === 0) {
          continue;
        }
        const ny = y + j;
        const nx = x + i;
        if (!this.inBounds(ny, nx)) {
          continue;
        }
        neighbourCoords.push([ny, nx]);
      }
    }
    return neighbourCoords;
  }
  valueAt(y: number, x: number) {
    if (!this.inBounds(y, x)) {
      throw new OutOfBoundsError();
    }
    return this.data[y][x];
  }
  setValueAt(y: number, x: number, value: T) {
    if (!this.inBounds(y, x)) {
      throw new OutOfBoundsError();
    }
    this.data[y][x] = value;
  }
  forEachCell(fn: ForEachCellFn<T>) {
    for (const row of this.data) {
      for (const cell of row) {
        fn(cell);
      }
    }
  }
  findFirst(item: T) {
    for (let y = 0; y < this.data.length; y++) {
      const row = this.data[y];
      for (let x = 0; x < row.length; x++) {
        if (this.valueAt(y, x) === item) {
          return [y, x];
        }
      }
    }
    return [-1, -1];
  }
}

export class OutOfBoundsError extends Error {
  constructor() {
    super("Out of bounds");
  }
}

type ForEachCellFn<T> = (value: T) => void;
