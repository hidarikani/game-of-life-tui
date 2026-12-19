import type { CellKey, GridSize, Point } from "@cell-auto/game-of-life-engine";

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

export const checkLiveCellsEqual = (a: CellKey[], b: CellKey[]): boolean =>
  a.length === b.length && new Set(a).isSubsetOf(new Set(b));
