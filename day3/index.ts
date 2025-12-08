import Reader from "../reader";

const inputReader = new Reader(3);

export function part1(input: string): number {
  const data: string = input;
  const lines: string[] = data.split("\n");
  let total: number = 0;
  for (const line of lines) {
    let switches: number[] = Array.from({ length: 2 }, () => 0);
    for (let i = 0; i < line.length; i++) {
      const num: number = +line[i];
      if (num > switches[0] && i < line.length - 1) {
        switches[0] = num;
        switches[1] = -1;
      } else if (num > switches[1]) {
        switches[1] = num;
      }
    }
    total += switches.reduce((a, c, i) => {
      return a + 10 ** (switches.length - (1 + i)) * c;
    }, 0);
  }
  return total;
}
export function part2(input: string): number {
  const data: string = input;
  const lines: string[] = data.split("\n");
  let total: number = 0;
  for (const line of lines) {
    let switches: number[] = Array.from({ length: 12 }, () => 0);
    for (let i = 0; i < line.length; i++) {
      const num: number = +line[i];
      for (let j = 0; j < switches.length; j++) {
        if (!enoughSpaceRemaining(line.length, i, switches.length, j)) {
          continue;
        }
        if (num > switches[j]) {
          switches[j] = num;
          resetSwitchesFromIndex(switches, j);
          break;
        }
      }
    }
    total += switches.reduce((a, c, i) => {
      return a + 10 ** (switches.length - (1 + i)) * c;
    }, 0);
  }
  return total;
}

const part1Answer = part1(inputReader.read());
const part2Answer = part2(inputReader.read());

console.log(`Part1: ${part1Answer}`);
console.log(`Part2: ${part2Answer}`);

function enoughSpaceRemaining(
  lineLength: number,
  elementIndex: number,
  switchesLength: number,
  switchIndex: number
): boolean {
  return lineLength - elementIndex >= switchesLength - switchIndex;
}

function resetSwitchesFromIndex(switches: number[], index: number): void {
  for (let i = index + 1; i < switches.length; i++) {
    switches[i] = 0;
  }
}
