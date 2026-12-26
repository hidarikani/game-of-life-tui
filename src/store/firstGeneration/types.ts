import type { WorldSnapshot } from "../../next/types.ts";
import type { GridMode } from "@cell-auto/game-of-life-engine";

export type SliceState = Readonly<{
  worldSnapshot: WorldSnapshot | null;
  gridMode: GridMode;
}>;
