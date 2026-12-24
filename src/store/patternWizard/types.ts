import type { WorldSnapshot } from "../../next/types.ts";

export interface SliceState {
  readonly worldSnapshot: {
    readonly in: WorldSnapshot | null;
    readonly out: WorldSnapshot | null;
  };
}
