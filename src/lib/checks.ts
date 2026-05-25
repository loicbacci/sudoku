import { type Grid, getBox, getCol, getRow, NO_NUMBER } from "./grid";

const hasDuplicates = (lst: number[]): boolean => {
  const present = Array(9).fill(false);

  for (const n of lst) {
    if (n === NO_NUMBER) continue;

    if (present[n - 1]) {
      // Number was already found
      return true;
    }

    present[n - 1] = true;
  }

  return false;
};

export const hasErrors = (grid: Grid): boolean => {
  // Check rows, cols and cells
  let i = 0;
  for (i = 0; i < 9; i++) {
    if (hasDuplicates(getRow(grid, i))) return true;
    if (hasDuplicates(getCol(grid, i))) return true;
    if (hasDuplicates(getBox(grid, i))) return true;
  }

  return false;
};

export const isFilled = (grid: Grid): boolean => {
  return grid.grid.map((n) => n !== NO_NUMBER).every((v) => v);
};
