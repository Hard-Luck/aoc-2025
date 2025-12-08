import { existsSync, mkdirSync, writeFileSync, readdirSync } from "fs";
import { join } from "path";

const rootDir = __dirname;

// Find the next day
const days = readdirSync(rootDir)
  .filter((f) => f.startsWith("day") && !isNaN(parseInt(f.slice(3))))
  .map((f) => parseInt(f.slice(3)))
  .sort((a, b) => b - a);

const nextDay = (days[0] || 0) + 1;
const dayDir = join(rootDir, `day${nextDay}`);

console.log(`Creating day ${nextDay}...`);

if (existsSync(dayDir)) {
  console.error(`Directory day${nextDay} already exists!`);
  process.exit(1);
}

mkdirSync(dayDir);
mkdirSync(join(dayDir, "__test__"));

const exampleInputsContent = `export const examples = [
  {
    input: "",
    part1: null,
    part2: null,
  },
];
`;

const indexContent = `import Reader from "../reader";

const inputReader = new Reader(${nextDay});

export function part1(input: string) {
  const data = input;
}
export function part2(input: string) {}

const part1Answer = part1(inputReader.readt());
const part2Answer = part2(inputReader.readt());

console.log(\`Part1: \${part1Answer}\`);
console.log(\`Part2: \${part2Answer}\`);
`;

const testContent = `import { describe, test, expect } from "vitest";
import { part1, part2 } from "../index";
import { examples } from "../example-inputs";

describe("Day ${nextDay}", () => {
  describe("Part 1", () => {
    test.each(
      examples.filter(ex => ex.part1 !== null).map((ex, i) => [i + 1, ex.part1, ex.input])
    )("input %d - expected: %d", (index, expected, input) => {
      const result = part1(input);
      expect(result).toBe(expected);
    });
  });

  describe("Part 2", () => {
    test.each(
      examples.filter(ex => ex.part2 !== null).map((ex, i) => [i + 1, ex.part2, ex.input])
    )("input %d - expected: %d", (index, expected, input) => {
      const result = part2(input);
      expect(result).toBe(expected);
    });
  });
});
`;

writeFileSync(join(dayDir, "index.ts"), indexContent);
writeFileSync(join(dayDir, "example-inputs.ts"), exampleInputsContent);
writeFileSync(join(dayDir, "input.txt"), "");
writeFileSync(join(dayDir, "test.txt"), "");
writeFileSync(join(dayDir, "__test__", `day${nextDay}.test.ts`), testContent);

console.log(`Day ${nextDay} created successfully!`);
