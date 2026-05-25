import { beforeEach, describe, expect, test } from "vitest";
import {
  createGrid,
  getBox,
  getCell,
  getCol,
  getRow,
  Grid,
  NO_NUMBER,
} from "../../src/lib/grid";

const randomInt = (minVal: number, maxVal: number) => {
  return Math.floor(Math.random() * (maxVal - minVal - 1)) + minVal;
};

describe("createGrid", () => {
  let grid: Grid;

  beforeEach(() => {
    grid = createGrid();
  });

  test("initializes grid correctly", () => {
    expect(grid.grid).toHaveLength(9 * 9);
    expect(grid.grid).toEqual(Array(9 * 9).fill(NO_NUMBER));
  });
  test("initializes hints correctly", () => {
    expect(grid.hints).toHaveLength(9 * 9);
    expect(grid.hints).toEqual(
      Array.from({ length: 9 * 9 }, () => Array(9).fill(false)),
    );
  });
});

test("getDigit works", () => {
  const val = randomInt(1, 9);
  const row = randomInt(0, 8);
  const col = randomInt(0, 8);

  const grid = createGrid();
  grid.grid[row * 9 + col] = val;

  expect(getCell(grid, row, col)).toBe(val);
});

test("getRow works", () => {
  const val = randomInt(1, 9);
  const row = randomInt(0, 8);

  const grid = createGrid();

  let i = 0;
  for (; i < 9; i++) {
    grid.grid[row * 9 + i] = val;
  }

  expect(getRow(grid, row)).toHaveLength(9);
  expect(getRow(grid, row)).toEqual(Array(9).fill(val));
  expect(getRow(grid, row)).toEqual(
    Array.from({ length: 9 }, (_, i) => getCell(grid, row, i)),
  );
});

test("getCol works", () => {
  const val = randomInt(1, 9);
  const col = randomInt(0, 8);

  const grid = createGrid();

  let i = 0;
  for (; i < 9; i++) {
    grid.grid[i * 9 + col] = val;
  }

  expect(getCol(grid, col)).toHaveLength(9);
  expect(getCol(grid, col)).toEqual(Array(9).fill(val));
  expect(getCol(grid, col)).toEqual(
    Array.from({ length: 9 }, (_, i) => getCell(grid, i, col)),
  );
});

test("getCell works", () => {
  const grid = createGrid();
  grid.grid = [
    0, 0, 0, 1, 1, 1, 2, 2, 2, 0, 0, 0, 1, 1, 1, 2, 2, 2, 0, 0, 0, 1, 1, 1, 2,
    2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 3, 3, 3, 4, 4, 4, 5, 5, 5, 3, 3, 3, 4, 4,
    4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 6, 6, 6, 7, 7, 7, 8, 8, 8, 6, 6, 6,
    7, 7, 7, 8, 8, 8,
  ];

  let i = 0;
  for (; i < 9; i++) {
    expect(getBox(grid, i)).toHaveLength(9);
    expect(getBox(grid, i)[0]).toBe(i);
  }
});
