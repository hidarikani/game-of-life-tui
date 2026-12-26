import type { PointNext, WorldSnapshot } from "../../next/types.ts";

export type SliceState = Readonly<{
  worldSnapshot: Readonly<{
    in: WorldSnapshot | null;
    out: WorldSnapshot | null;
  }>;
  worldRender: string | null;
  offset: PointNext;
  issues: readonly string[];
}>;
