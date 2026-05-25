import {
  type Grid,
  getBoxFromGridIndex,
  getColFromGridIndex,
  getRowFromGridIndex,
} from "./grid";

export const addHints = (grid: Grid): Grid => {
  const newHints = grid.hints;

  // Check every digit
  let i = 0;
  for (; i < 9 * 9; i++) {
    // Get row, col, and cell
    let checkedNumbers = new Set<number>();

    checkedNumbers = checkedNumbers.union(
      new Set(getRowFromGridIndex(grid, i)),
    );
    checkedNumbers = checkedNumbers.union(
      new Set(getColFromGridIndex(grid, i)),
    );
    checkedNumbers = checkedNumbers.union(
      new Set(getBoxFromGridIndex(grid, i)),
    );

    // Add every missing digit to hint
    let j = 0;
    for (; j < 9; j++) {
      newHints[i][j] = !checkedNumbers.has(j + 1);
    }

    // console.log([
    //   i,
    //   getRowForIndex(grid, i),
    //   getColForIndex(grid, i),
    //   getBoxForIndex(grid, i),
    //   newHints[i],
    // ]);
  }

  return {
    grid: grid.grid,
    hints: newHints,
  };
};
