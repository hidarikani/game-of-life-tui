import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";

export type MeasureCallback = (gridSize: GridSize) => void;
export type MoveCallback = (grid: IGrid) => void;

export interface Props {
  onMeasure?: MeasureCallback;
  onMove?: MoveCallback;
}
