import { Grid } from "../grid";

export class InputParser {
  input: string;
  constructor(input: string, options?: ParserOptions) {
    this.input = options?.strip ? input.trim() : input;
  }
  toGrid() {
    const data = this.input.split("\n").map((line) => line.split(""));
    for (const row of data) {
      if (row.length !== data[0].length) {
        throw new MalformedDataError();
      }
    }
    return new Grid(data);
  }
  toChunks() {
    return this.input
      .split(/\n{2,}/)
      .map((chunk) => chunk.split("\n").map((line) => line.trim()));
  }
  toRows(options?: {
    separator?: string;
    splitRowsOn?: undefined;
    raw?: Boolean;
  }): string[];
  toRows(options: {
    separator?: string;
    splitRowsOn: string | RegExp;
    raw?: Boolean;
  }): string[][];
  toRows({ separator = "\n", splitRowsOn, raw = false }: ToRowsOptions = {}):
    | string[]
    | string[][] {
    let rows = this.input.split(separator);
    if (!raw) rows = rows.map((line) => line.trim());
    if (splitRowsOn !== undefined) {
      return rows.map((row) => row.split(splitRowsOn));
    }
    return rows;
  }
}

type ParserOptions = {
  strip?: boolean;
};
type ToRowsOptions = {
  separator?: string;
  splitRowsOn?: string | RegExp;
  raw?: Boolean;
};

export class MalformedDataError extends Error {
  constructor() {
    super("Data cannot be parsed into uniform grid");
  }
}
