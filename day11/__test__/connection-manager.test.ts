import { describe, expect, it } from "vitest";
import { ConnectionManager } from "../connection-manager";

describe("ConnectionManager", () => {
  describe("constructor", () => {
    it("parses a connection and it's mapping", () => {
      const connection = "a: b";
      const connectionManager = new ConnectionManager([connection]);
      expect(connectionManager.connectedGraph).toEqual({ a: ["b"] });
    });
    it("parses a connection that connect to multiple connections", () => {
      const connection = "a: b c";
      const connectionManager = new ConnectionManager([connection]);
      expect(connectionManager.connectedGraph).toEqual({ a: ["b", "c"] });
    });
    it("parses connections for multiple connections", () => {
      const connections = ["a: b c", "b: d", "c: out", "d: out"];

      const connectionManager = new ConnectionManager(connections);
      expect(connectionManager.connectedGraph).toEqual({
        a: ["b", "c"],
        b: ["d"],
        c: ["out"],
        d: ["out"],
      });
    });
  });
  describe("pathsFromXtoOut", () => {
    it("counts counts a single path from start to finish", () => {
      const connection = "you: out";
      const connectionManager = new ConnectionManager([connection]);
      expect(connectionManager.pathsFromXtoOut("you")).toBe(1);
    });
    it("counts multiple different paths from start to finish", () => {
      const connections = ["you: out a", "a: out"];
      const connectionManager = new ConnectionManager(connections);
      expect(connectionManager.pathsFromXtoOut("you")).toBe(2);
    });
  });
});
