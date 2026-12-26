import type { WorldSnapshot } from "../../../../next/types.ts";
import type { EmptyCallback } from "../../../../types.ts";
import type { IGrid } from "@cell-auto/game-of-life-engine";

export type WorldSnapshotCallback = (worldSnapshot: WorldSnapshot) => void;

export interface Props {
  grid: IGrid;
  onCancel: EmptyCallback;
  onSubmit: WorldSnapshotCallback;
}
