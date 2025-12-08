export class CelephodTranslator {
  columns: string[][];
  constructor(columns: string[][]) {
    this.columns = columns;
  }
  translate() {
    const newColumns = [];
    for (let i = 0; i < this.columns.length; i++) {
      const numbers = [];
      for (let j = 0; j < this.columns[0].length - 1; j++) {
        numbers.push(this.columns[i][j]);
      }
      const newNumbers = [];
      for (const number of numbers) {
        for (let l = 0; l < number.length; l++) {
          if (!newNumbers[l]) {
            newNumbers.push("");
          }
          newNumbers[l] += number[l];
        }
      }
      newColumns.push(newNumbers);
    }
    newColumns.forEach((col, i) => {
      col.push(this.columns[i].at(-1) as string);
    });
    return newColumns;
  }
}
