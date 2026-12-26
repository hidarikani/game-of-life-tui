/**
 * @file
 * Improvements to @cell-auto/game-of-life-engine
 * Remove after backporting
 */

import type { EmptyCallback } from "../types.ts";
import type {
  CellKey,
  GridMode,
  GridSize,
  IEngine,
  IGrid,
  Point,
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
export type PointNext = Readonly<Point>;

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export type GridSizeNext = Readonly<GridSize>;

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export type LiveCellsNext = readonly CellKey[];

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export interface WorldSnapshotConstructorProps {
  worldSnapshot: WorldSnapshot;
  gridMode: GridMode;
}

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export interface IGridNext extends IGrid {
  clone(): IGridNext;
  serialize(): string;
  get liveCellsNext(): LiveCellsNext;
  get snapshot(): WorldSnapshot;
}

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export type WorldSnapshot = Readonly<{
  gridSize: GridSizeNext;
  liveCells: LiveCellsNext;
}>;
