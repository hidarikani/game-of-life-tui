import type { WorldSnapshot } from "../../../../../next/types.ts";
import type { GridSize, IGrid, Point } from "@cell-auto/game-of-life-engine";

export type WorldSnapshotCallback = (
  worldSnapshot: WorldSnapshot | null,
  wordSize: GridSize | null,
  offset: Point,
) => void;

export interface Props {
  local: IGrid;
  onSnapshot: WorldSnapshotCallback;
}
