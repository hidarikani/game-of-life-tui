import type { GridSize } from "@cell-auto/game-of-life-engine";

export const UNMEASURED = "Waiting for available space measurement...";

export const genErrOverflow = (outer: GridSize, inner: GridSize) =>
  `Provided grid ${outer.w}x${outer.h} overflows container size ${inner.w}x${inner.h}`;
