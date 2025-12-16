import { log } from "node:console";

export class ConnectionManager {
  connectedGraph: Record<string, string[]>;
  cache: Record<string, number> = {};
  constructor(connections: string[]) {
    this.connectedGraph = this.parseConnections(connections);
  }
  clearCache() {
    this.cache = {};
  }
  pathsFromXtoOut(x: string, end = "out") {
    if (this.cache[x] !== undefined) return this.cache[x];
    if (x === end) {
      return 1;
    }
    let total = 0;
    if (!this.connectedGraph?.[x]) {
      this.cache[x] = 0;
      return 0;
    }
    for (const destination of this.connectedGraph[x]) {
      let subtotal = this.pathsFromXtoOut(destination, end);
      total += subtotal;
    }
    this.cache[x] = total;
    return total;
  }

  private parseConnections(connections: string[]) {
    const connectedGraph: Record<string, string[]> = {};
    connections.forEach((connection) => {
      const [from, to] = this.parseConnection(connection);
      connectedGraph[from] = to;
    });
    return connectedGraph;
  }
  private parseConnection(connection: string): [string, string[]] {
    const [from, to] = connection.split(": ");
    return [from, to.split(" ")];
  }
}
