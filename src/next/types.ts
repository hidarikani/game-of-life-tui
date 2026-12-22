/**
 * @file
 * Improvements to @cell-auto/game-of-life-engine
 * Remove after backporting
 */

import type { EmptyCallback } from "../types.ts";
import type {
  CellKey,
  GridSize,
  IEngine,
  IGrid,
} from "@cell-auto/game-of-life-engine";

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export interface IEngineNext extends IEngine {
  subscribe(listener: EmptyCallback): EmptyCallback;
  getSnapshot(): IGrid;
  tick(): void;
  evolveGrid(): void;
  toString(): string;
}

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export type LiveCellsNext = ReadonlySet<CellKey>;

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export interface IGridNext extends IGrid {
  clone(): IGridNext;
  serialize(): string;
  get liveCellSet(): LiveCellsNext;
  get snapshot(): WorldSnapshot;
}

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export interface WorldSnapshot {
  gridSize: Readonly<GridSize>;
  liveCells: LiveCellsNext;
}
