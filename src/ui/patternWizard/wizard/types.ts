import type { IGrid } from "@cell-auto/game-of-life-engine";

import type { EmptyCallback } from "../../../types.ts";

export type PatternWizardCallback = (grid: IGrid) => void;

export interface Props {
  onCancel: EmptyCallback;
  onSubmit: PatternWizardCallback;
}
