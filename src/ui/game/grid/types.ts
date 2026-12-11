import type { GridSize } from "@cell-auto/game-of-life-engine";

export type MeasureCallback = (gridSize: GridSize) => void;

export interface Props {
  onMeasure: MeasureCallback;
}
