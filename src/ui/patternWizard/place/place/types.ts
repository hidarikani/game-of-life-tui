import type { IGrid } from "@cell-auto/game-of-life-engine";

import type { EmptyCallback } from "../../../../types.ts";

export type SubmitCallback = (grid: IGrid) => void;

export interface Props {
  grid: IGrid;
  onCancel: EmptyCallback;
  onSubmit: SubmitCallback;
}
