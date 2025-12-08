import { log } from "node:console";
import { MalformedDataError } from "../utils/input-parser";
import { ShouldNotReachError } from "../utils/should-not-reach";

export class CalculationColumniser {
  private originalData: string[][] | string[];
  data: string[][];
  constructor(data: string[] | string[][]) {
    this.originalData = data;
    this.data = this.toColumns(data);
  }

  private toColumns(data: string[] | string[][]): string[][] {
    if (data[0] && Array.isArray(data[0])) {
      return this.preSplitRowsToColumns(data as string[][]);
    }
    return this.arrayOfStringsToColumns(data as string[]);
  }
  private arrayOfStringsToColumns(data: string[]): string[][] {
    const columnisedData = [];
    const operators = data[data.length - 1].matchAll(/\*|\+/g);
    let start = 0;
    for (const { index } of [...operators].slice(1)) {
      const col: string[] = [];
      for (const row of data) {
        col.push(row.slice(start, index - 1));
      }
      start = index;
      columnisedData.push(col);
    }
    const col = [];
    for (const row of data) {
      col.push(row.slice(start));
    }
    columnisedData.push(col);
    return columnisedData;
  }

  private preSplitRowsToColumns(data: string[][]) {
    const columnisedData: string[][] = [];
    for (let i = 0; i < data[0].length; i++) {
      const column: string[] = [];
      columnisedData.push(column);
      for (let j = 0; j < data.length; j++) {
        if (!data[j][i]) {
          throw new MalformedDataError();
        }
        column.push(data[j][i]);
      }
    }
    return columnisedData;
  }
}
