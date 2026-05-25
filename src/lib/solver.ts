import {
  getBoxIndicesFromBoxIndex,
  getColIndicesFromColIndex,
  getRowIndicesFromRowIndex,
  Grid,
  NO_NUMBER,
  setCellFromIndex,
} from "./grid";
import { addHints } from "./hints";

// Singles
const fullHouseSolve = (grid: Grid): Grid => {
  /**
   * A Full House is a row, column or box with a single unsolved cell.
   *
   * There is only one missing digit and one empty cell. The last candidate is both a
   * Naked Single and a Hidden Single. Full Houses are very easy to spot, but they occur
   * mainly when the puzzle is near completion.
   *
   * http://sudopedia.enjoysudoku.com/Full_House.html
   */

  let res: Grid = grid;

  const _solve = (varGrid: Grid, idx: number[]): Grid => {
    const vals: [number, number, boolean[]][] = idx.map((i) => [
      i,
      varGrid.grid[i],
      varGrid.hints[i],
    ]);

    // Find and check one missing
    const missing: [number, number, boolean[]][] = vals.filter(
      ([_i, n, _hs]) => n === NO_NUMBER,
    );

    // console.log([idx, missing]);

    if (missing.length !== 1) return varGrid;

    // Find which is missing from hints
    const index = missing[0][0];
    const hs = missing[0][2];

    const val = hs.findIndex((b) => b) + 1;
    return setCellFromIndex(varGrid, index, val);
  };

  // Check rows, cols, and boxes
  let i = 0;
  for (; i < 9; i++) {
    res = _solve(res, getRowIndicesFromRowIndex(i));
    res = _solve(res, getColIndicesFromColIndex(i));
    res = _solve(res, getBoxIndicesFromBoxIndex(i));
  }

  return res;
};

const lastDigitSolve = (grid: Grid): Grid => {
  /**
   * When there is only one instance of a digit missing in the grid, it can only go into
   * a single cell. This is the Last Digit.
   *
   * The Last Digit is a Hidden Single in all its houses. It is easily spotted with
   * Cross-Hatching.
   *
   * http://sudopedia.enjoysudoku.com/Last_Digit.html
   */

  let res = grid;
  const digitToIdx = new Map<number, number[]>();

  // Init map
  let i: number;
  for (i = 0; i < 9; i++) {
    digitToIdx.set(i + 1, []);
  }

  // Find sightings of all hints
  for (i = 0; i < 9 * 9; i++) {
    const hs = grid.hints[i];

    let j = 0;
    for (; j < hs.length; j++) {
      if (hs[j]) {
        const oldArr = digitToIdx.get(j + 1);
        if (oldArr === undefined) continue;

        oldArr.push(i);
      }
    }
  }

  // Find ones with only one candidate
  for (const [n, idx] of digitToIdx) {
    if (idx.length !== 1) continue;

    // Set the digit
    res = setCellFromIndex(res, idx[0], n);
  }

  return res;
};

const areArraysEqual = <T>(arr1: T[], arr2: T[]): boolean => {
  if (arr1.length !== arr2.length) return false;

  let i = 0;
  for (; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }

  return true;
};

// Full solve
export const solve = (grid: Grid): Grid => {
  let contLoop = true;

  // Ensure we have up to date hints
  let curGrid = addHints(grid);
  let prevGrid = curGrid;

  do {
    curGrid = fullHouseSolve(curGrid);
    curGrid = lastDigitSolve(curGrid);

    contLoop = !areArraysEqual(prevGrid.grid, curGrid.grid);

    prevGrid = curGrid;
  } while (contLoop);

  console.log("Done solving");

  return curGrid;
};
