import type { GridSize } from "@cell-auto/game-of-life-engine";

export const HEADING = "Present Generation Render";
export const DESCRIPTION = "View a render of the last simulation generation";

export const TICK_HINT = "T/t tick";
export const ADD_PATTERN_HINT = "P/p add pattern";

export const genMsgGridSize = (gridSize: GridSize) =>
  `Grid Size: ${gridSize.w}x${gridSize.h}`;
