import { log } from "node:console";

export type Light = string;
export type ButtonCombo = number[];
export type Joltages = number[];
export type ManualLine = [Light, ButtonCombo[], Joltages];
export class ManualReader {
  lines: ManualLine[];
  constructor(rows: string[]) {
    this.lines = this.parseRows(rows);
  }
  getline(line: number) {
    return this.lines[line - 1];
  }
  private parseRows(rows: string[]): ManualLine[] {
    let lines: ManualLine[] = [];
    for (const row of rows) {
      const light = this.parseLight(row);
      const combos = this.parseButtonCombos(row);
      const joltages = this.parseJoltages(row);
      lines.push([light, combos, joltages]);
    }
    return lines;
  }
  private parseLight(row: string) {
    let light = row.match(/[\.#]+/)?.[0] || "";
    light = light.replace(/\./g, "0");
    light = light.replace(/#/g, "1");
    return light;
  }
  private parseButtonCombos(row: string) {
    const matches = row.match(/\((.*?)\)/g) || [];
    const combos = matches.map((match) => match.replace(/[\(\)]/g, ""));
    return combos.map((x) => x.split(",").map(Number)) as ButtonCombo[];
  }
  private parseJoltages(row: string) {
    let joltages = row.match(/\{[\d,]+\}/)?.[0] || "";
    return joltages.match(/\d+/g)?.map(Number) as Joltages;
  }
}
