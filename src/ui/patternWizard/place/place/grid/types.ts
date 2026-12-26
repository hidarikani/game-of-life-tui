import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";

export type WorldSnapshotCallback = (
  wordSize: GridSize | null,
) => void;

export interface Props {
  local: IGrid;
  onSnapshot: WorldSnapshotCallback;
}
