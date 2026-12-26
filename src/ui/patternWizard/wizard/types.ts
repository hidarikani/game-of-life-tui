import type { WorldSnapshot } from "../../../next/types.ts";
import type { EmptyCallback } from "../../../types.ts";

export type WorldSnapshotCallback = (worldSnapshot: WorldSnapshot) => void;

export interface Props {
  onCancel: EmptyCallback;
  onSubmit: WorldSnapshotCallback;
}
