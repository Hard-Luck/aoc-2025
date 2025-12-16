import { log } from "node:console";
import Reader from "../reader";
import { InputParser } from "../utils/input-parser";
import { ConnectionManager } from "./connection-manager";

const inputReader = new Reader(11);
export function part1(input: string) {
  const parser = new InputParser(input, { strip: true });
  const rows = parser.toRows();
  const connectionManager = new ConnectionManager(rows);
  return connectionManager.pathsFromXtoOut("you");
}
export function part2(input: string) {
  const parser = new InputParser(input, { strip: true });
  const rows = parser.toRows();
  const connectionManager = new ConnectionManager(rows);
  const svrtodac = connectionManager.pathsFromXtoOut("svr", "dac");
  connectionManager.clearCache();
  const svrtofft = connectionManager.pathsFromXtoOut("svr", "fft");
  connectionManager.clearCache();
  const fftodac = connectionManager.pathsFromXtoOut("fft", "dac");
  connectionManager.clearCache();
  const dactofft = connectionManager.pathsFromXtoOut("dac", "fft"); // 0
  connectionManager.clearCache();
  const dactoout = connectionManager.pathsFromXtoOut("dac", "out");
  connectionManager.clearCache();
  const ffttoout = connectionManager.pathsFromXtoOut("fft", "out");
  connectionManager.clearCache();

  const upperBound = connectionManager.pathsFromXtoOut("svr", "out");

  const svrTodacTofftToOut = svrtodac * dactofft * ffttoout;
  const svrTofftTodacToOut =
    BigInt(svrtofft) * BigInt(fftodac) * BigInt(dactoout);
  console.log({
    svrTodacTofftToOut,
    svrTofftTodacToOut,
    svrtodac,
    svrtofft,
    fftodac,
    dactofft,
    ffttoout,
    dactoout,
    upperBound,
  });
}

const TEST_ONLY = false;
if (!TEST_ONLY) {
  const part1Answer = part1(inputReader.read());
  const part2Answer = part2(inputReader.read());

  console.log(`Part1: ${part1Answer}`);
  console.log(`Part2: ${part2Answer}`);
}
