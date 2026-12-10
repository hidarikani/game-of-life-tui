import type { EmptyCallback } from "../../../../types.ts";

export type SubmitCallback = (
  patternKey: string,
  patternGeneration: number,
) => void;

export interface Props {
  onCancel: EmptyCallback;
  onSubmit: SubmitCallback;
}
