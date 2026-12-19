import type { EmptyCallback } from "../../../types.ts";

export interface Props {
  label: string;
  onPress: EmptyCallback;
  isDisabled?: boolean;
  id?: string;
}
