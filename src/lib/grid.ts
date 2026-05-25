export const NO_NUMBER: number = -1;

export interface Grid {
  grid: number[];
  hints: boolean[][];
}

const INDICES_GRID: Grid = {
  grid: Array.from({ length: 9 * 9 }, (_, i) => i),
  hints: Array(9 * 9).fill(Array(9).fill(false)),
};

export const createGrid = (): Grid => {
  const hints = Array(9 * 9);
  let i = 0;
  for (; i < 9 * 9; i++) {
    hints[i] = Array(9).fill(false);
  }

  return {
    grid: Array(9 * 9).fill(NO_NUMBER),
    hints: hints,
  };
};

export const createSampleGrid = (): Grid => {
  const grid = createGrid();

  grid.grid = [
    NO_NUMBER,
    NO_NUMBER,
    2,
    7,
    NO_NUMBER,
    1,
    NO_NUMBER,
    NO_NUMBER,
    6,
    NO_NUMBER,
    NO_NUMBER,
    NO_NUMBER,
    6,
    9,
    -1,
    -1,
    1,
    -1,
    -1,
    9,
    6,
    -1,
    8,
    -1,
    -1,
    5,
    3,
    9,
    8,
    4,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    2,
    -1,
    -1,
    -1,
    -1,
    -1,
    6,
    4,
    -1,
    6,
    -1,
    3,
    -1,
    -1,
    5,
    8,
    -1,
    -1,
    -1,
    7,
    8,
    -1,
    1,
    4,
    9,
    -1,
    -1,
    4,
    2,
    -1,
    3,
    6,
    7,
    -1,
    -1,
    5,
    5,
    -1,
    1,
    -1,
    -1,
    9,
    3,
    -1,
    4,
  ];

  return grid;
};

export const getCell = (grid: Grid, row: number, col: number): number => {
  return grid.grid[row * 9 + col];
};

export const setCellFromIndex = (
  grid: Grid,
  index: number,
  value: number,
): Grid => {
  // Remove hints from box
  const newGrid = clearHints(grid, index);

  const newInnerGrid = newGrid.grid;
  newInnerGrid[index] = value;

  const newHints = grid.hints;

  // Remove new value from relevant hints
  for (const i of getRowIndicesFromGridIndex(index)) {
    newHints[i][value - 1] = false;
  }
  for (const i of getColIndicesFromGridIndex(index)) {
    newHints[i][value - 1] = false;
  }
  for (const i of getBoxIndicesFromGridIndex(index)) {
    newHints[i][value - 1] = false;
  }

  return {
    grid: newInnerGrid,
    hints: newHints,
  };
};

/* ROWS */

export const getRow = (grid: Grid, row: number): number[] => {
  return grid.grid.slice(row * 9, row * 9 + 9);
};

export const getRowFromGridIndex = (
  grid: Grid,
  gridIndex: number,
): number[] => {
  return getRow(grid, Math.floor(gridIndex / 9));
};

export const getRowIndicesFromGridIndex = (gridIndex: number): number[] => {
  return getRowFromGridIndex(INDICES_GRID, gridIndex);
};

export const getRowIndicesFromRowIndex = (rowIndex: number): number[] => {
  return getRowFromGridIndex(INDICES_GRID, rowIndex * 9);
};

/* COLS */

export const getCol = (grid: Grid, col: number): number[] => {
  const res = Array<number>(9);

  let i = 0;
  for (; i < 9; i++) {
    res[i] = grid.grid[i * 9 + col];
  }

  return res;
};

export const getColFromGridIndex = (
  grid: Grid,
  gridIndex: number,
): number[] => {
  return getCol(grid, gridIndex % 9);
};

export const getColIndicesFromGridIndex = (gridIndex: number): number[] => {
  return getColFromGridIndex(INDICES_GRID, gridIndex);
};

export const getColIndicesFromColIndex = (colIndex: number): number[] => {
  return getColFromGridIndex(INDICES_GRID, colIndex);
};

/* BOXES */

export const getBox = (grid: Grid, boxIndex: number): number[] => {
  const startCol = (boxIndex % 3) * 3;
  const startRow = Math.floor(boxIndex / 3) * 3;

  const res = Array<number>(9);

  let i = 0;
  for (; i < 9; i++) {
    const boxRow = i % 3;
    const boxCol = Math.floor(i / 3);

    res[i] = getCell(grid, startRow + boxRow, startCol + boxCol);
  }

  return res;
};

export const getBoxFromGridIndex = (
  grid: Grid,
  gridIndex: number,
): number[] => {
  let boxIndex: number = -1;

  const col = gridIndex % 9;
  const row = Math.floor(gridIndex / 9);

  if (col < 3) {
    if (row < 3) boxIndex = 0;
    if (row >= 3 && row < 6) boxIndex = 3;
    if (row >= 6) boxIndex = 6;
  }

  if (col >= 3 && col < 6) {
    if (row < 3) boxIndex = 1;
    if (row >= 3 && row < 6) boxIndex = 4;
    if (row >= 6) boxIndex = 7;
  }

  if (col >= 6) {
    if (row < 3) boxIndex = 2;
    if (row >= 3 && row < 6) boxIndex = 5;
    if (row >= 6) boxIndex = 8;
  }

  return getBox(grid, boxIndex);
};

export const getBoxIndicesFromGridIndex = (gridIndex: number): number[] => {
  return getBoxFromGridIndex(INDICES_GRID, gridIndex);
};

export const getBoxIndicesFromBoxIndex = (boxIndex: number): number[] => {
  let gridIndex = boxIndex * 3;

  if (boxIndex >= 3) gridIndex += 9*2;
  if (boxIndex >= 6) gridIndex += 9*2;

  return getBoxFromGridIndex(INDICES_GRID, boxIndex);
};

/* HINTS */

export const getHints = (grid: Grid, row: number, col: number): boolean[] => {
  return grid.hints[row * 9 + col];
};

export const hasHint = (
  grid: Grid,
  row: number,
  col: number,
  value: number,
): boolean => {
  return grid.hints[row * 9 + col][value];
};

const clearHints = (grid: Grid, index: number): Grid => {
  const newHints = grid.hints;

  const emptyHints = Array(9).fill(false);
  newHints[index] = emptyHints;

  return {
    grid: grid.grid,
    hints: newHints,
  };
};
