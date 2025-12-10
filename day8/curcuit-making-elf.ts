export class CurcuitMakingElf {
  private distances: [string, string, number][];
  curcuits: Set<string>[] = [];
  totalBoxes: number;
  lastConnection: number[][] | null = null;
  constructor(distances: [string, string, number][]) {
    this.distances = distances;
    this.totalBoxes = Math.floor((distances.length * 2) ** 0.5) + 1;
  }
  group(limit = Infinity) {
    let i = 0;
    for (const [a, b] of this.distances) {
      if (this.curcuitSizes[0] === this.totalBoxes) {
        return;
      }
      this.lastConnection = [
        a.split(",").map(Number),
        b.split(",").map(Number),
      ];
      let found = false;
      if (i >= limit) break;
      const containing = this.curcuits.filter((x) => x.has(a) || x.has(b));
      const notContaining = this.curcuits.filter(
        (x) => !(x.has(a) || x.has(b))
      );
      if (containing.length) {
        const newBigSet = new Set<string>([a, b]);
        containing.forEach((set) => set.forEach((x) => newBigSet.add(x)));
        this.curcuits = [newBigSet, ...notContaining];
      } else {
        this.curcuits.push(new Set([a, b]));
      }

      i++;
    }
  }

  get curcuitSizes() {
    return this.curcuits.map((x) => x.size);
  }
}
