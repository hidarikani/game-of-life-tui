import type { IEngine, IGrid } from "@cell-auto/game-of-life-engine";

import type { EmptyCallback } from "../types.ts";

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
export interface IGridNext extends IGrid {
  clone(): IGridNext;
  serialize(): string;
}
