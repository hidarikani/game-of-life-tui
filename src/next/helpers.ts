import type { LiveCellsNext, WorldSnapshot } from "./types.ts";
import type { GridSize, Point } from "@cell-auto/game-of-life-engine";

export const comparePoints = (a: Point, b: Point): number => {
  if (a.y !== b.y) {
    return a.y - b.y;
  }

  return a.x - b.x;
};

export const checkPointsEqual = (a: Point, b: Point) => {
  return a.x === b.x && a.y === b.y;
};

export const checkGridSizeEqual = (a: GridSize, b: GridSize) => {
  return a.w === b.w && a.h === b.h;
};

export const checkLiveCellsEqual = (
  a: LiveCellsNext,
  b: LiveCellsNext,
): boolean => a.length === b.length && new Set(a).isSubsetOf(new Set(b));

export const compareWorldSnaps = (
  a: WorldSnapshot | null,
  b: WorldSnapshot | null,
) => {
  if (a === b) {
    return true;
  }

  if (a === null || b === null) {
    return false;
  }

  const gridSizeEqual = checkGridSizeEqual(a.gridSize, b.gridSize);
  const liveCellsEqual = checkLiveCellsEqual(a.liveCells, b.liveCells);
  return gridSizeEqual && liveCellsEqual;
};
