import type { WorldSnapshot } from "../../../../../next/types.ts";
import type { IGrid } from "@cell-auto/game-of-life-engine";

export type WorldSnapshotCallback = (
  worldSnapshot: WorldSnapshot | null,
) => void;

export interface Props {
  local: IGrid;
  onSnapshot: WorldSnapshotCallback;
}
