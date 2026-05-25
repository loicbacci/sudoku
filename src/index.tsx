import { hydrate, prerender as ssr } from "preact-iso";
import { useEffect, useRef, useState } from "preact/hooks";
import {
  createGrid,
  createSampleGrid,
  Grid,
  NO_NUMBER,
  setCellFromIndex,
} from "./lib/grid";
import { addHints } from "./lib/hints";
import { solve } from "./lib/solver";
import "./style.css";

const getCellClasses = (
  grid: Grid,
  index: number,
  selected: number | null,
): string => {
  let res = "@container flex items-center justify-center text-ctp-text";

  // positional gridline borders — ALWAYS applied, so the cell never changes size
  if (index % 3 === 0) res += " border-l-2 border-l-ctp-overlay2";
  if (index % 9 === 8) res += " border-r-2 border-r-ctp-overlay2";
  else res += " border-r border-r-ctp-overlay0";
  if (Math.floor(index / 9) % 3 === 0)
    res += " border-t-2 border-t-ctp-overlay2";
  if (Math.floor(index / 9) === 8) res += " border-b-2 border-b-ctp-overlay2";
  else res += " border-b border-b-ctp-overlay0";

  // selection — ring + tint, drawn over the top, zero layout impact
  if (selected === index) {
    res += " ring-2 ring-inset ring-ctp-lavender bg-ctp-lavender/20";
  } else {
    res += " hover:bg-ctp-overlay2/20";
  }

  // Highlight if value at selected is the same
  if (
    selected !== null &&
    grid.grid[selected] !== NO_NUMBER &&
    grid.grid[selected] === grid.grid[index] &&
    index !== selected
  ) {
    res += " bg-ctp-lavender/70 text-ctp-base";
  }

  return res;
};

export function App() {
  const [selected, setSelected] = useState<number | null>(null);
  const [grid, setGrid] = useState(createSampleGrid());

  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const setSelectedCell = (nbr: number): void => {
    const curSel = selectedRef.current;
    if (curSel !== null) {
      setGrid((oldGrid) =>
        setCellFromIndex(
          oldGrid,
          curSel,
          oldGrid.grid[curSel] === nbr ? NO_NUMBER : nbr,
        ),
      );
    }
  };

  // useEffect(() => {
  //   if (selected === null) return;
  //   console.log(selected);
  // }, [grid, selected]);

  // Handle keys
  useEffect(() => {
    const handleKeyPresses = (e: globalThis.KeyboardEvent) => {
      e.preventDefault();

      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        setSelected((prev) => {
          if (prev === null) return 0;

          let row = Math.floor(prev / 9);
          let col = prev % 9;

          switch (e.key) {
            case "ArrowDown":
              row = Math.min(8, row + 1);
              break;
            case "ArrowUp":
              row = Math.max(0, row - 1);
              break;
            case "ArrowRight":
              col = Math.min(8, col + 1);
              break;
            case "ArrowLeft":
              col = Math.max(0, col - 1);
              break;
          }

          return row * 9 + col;
        });
      }

      // Add number
      if (
        Array.from({ length: 9 }, (_, i) => (i + 1).toString()).includes(e.key)
      ) {
        setSelectedCell(parseInt(e.key, 10));
      }

      // Delete Number
      if (["Backspace", "Delete"].includes(e.key)) {
        setSelectedCell(NO_NUMBER);
      }

      // console.log(e.key);
    };

    document.addEventListener("keydown", handleKeyPresses);

    return () => {
      document.removeEventListener("keydown", handleKeyPresses);
    };
  }, [setSelected]);

  return (
    <div class="flex flex-col gap-10 max-w-2xl mx-auto py-5">
      <h1 class="text-5xl font-bold text-ctp-text">Sudoku</h1>

      <div class="flex flex-row gap-10">
        {/* Grid */}
        <div class="aspect-square w-full mx-auto grid grid-cols-9 grid-rows-9">
          {grid.grid.map((cell, i) => (
            <button
              key={i}
              class={getCellClasses(grid, i, selected)}
              type="button"
              onClick={() => setSelected(selected === i ? null : i)}
            >
              {cell === NO_NUMBER ? (
                <div class="aspect-square w-full grid grid-cols-3 grid-rows-3">
                  {Array.from({ length: 9 }, (_, j) => j).map((n) => (
                    <div
                      class={
                        "@container flex items-center justify-center aspect-square text-ctp-overlay1 text-sm" +
                        (grid.hints[i][n]
                          ? selected !== null && grid.grid[selected] === n + 1
                            ? " bg-ctp-lavender/30"
                            : ""
                          : "")
                      }
                    >
                      {grid.hints[i][n] ? n + 1 : ""}
                    </div>
                  ))}
                </div>
              ) : (
                <span class="text-3xl leading-none">{cell}</span>
              )}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div class="flex flex-col gap-5">
          <h2 class="text-lg font-bold text-ctp-text">Controls</h2>

          <div class="aspect-square mx-auto grid grid-cols-3 gap-2 min-w-35">
            {Array.from({ length: 9 }, (_, i) => i).map((i) => (
              <button
                type="button"
                key={i}
                class="@container flex items-center justify-center rounded-md bg-ctp-surface0 hover:bg-ctp-surface0/50 active:bg-ctp-surface2"
                onClick={() => setSelectedCell(i + 1)}
              >
                <span class="text-ctp-text text-2xl aspect-square">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>

          <div class="flex flex-col gap-2">
            <button
              type="button"
              class="text-ctp-text text-lg bg-ctp-surface0 hover:bg-ctp-surface0/50 active:bg-ctp-surface2 rounded-md"
              onClick={() => setGrid(addHints(grid))}
            >
              Add hints
            </button>

            <button
              type="button"
              class="text-ctp-text text-lg bg-ctp-surface0 hover:bg-ctp-surface0/50 active:bg-ctp-surface2 rounded-md"
              onClick={() => setGrid(solve(grid))}
            >
              Solve
            </button>

            <button
              type="button"
              class="text-ctp-text text-lg bg-ctp-surface0 hover:bg-ctp-surface0/50 active:bg-ctp-surface2 rounded-md"
              onClick={() => setGrid(createGrid())}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  const appElement = document.getElementById("app");
  if (appElement) {
    hydrate(<App />, appElement);
  }
}

// biome-ignore lint/suspicious/noExplicitAny: Doesn't matter
export async function prerender(data: any) {
  return await ssr(<App {...data} />);
}
