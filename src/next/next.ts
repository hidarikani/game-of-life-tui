/**
 * @file
 * Improvements to @cell-auto/game-of-life-engine
 * Remove after backporting
 */

import type { EmptyCallback } from "../types.ts";
import type {
  IEngineNext,
  IGridNext,
  LiveCellsNext,
  WorldSnapshot,
  WorldSnapshotConstructorProps,
} from "./types.ts";
import type {
  CellKey,
  GridSize,
  IGrid,
  LiveCells,
  Point,
} from "@cell-auto/game-of-life-engine";

import { Engine, Grid, pointToCellKey } from "@cell-auto/game-of-life-engine";

import { KEY_SEPARATOR } from "./constants.ts";
import { comparePoints } from "./helpers.ts";

/**
 * Not exported from the package root, and its package.json "exports" map
 * blocks deep imports, so it's reached via a relative path into node_modules.
 * TS picks up types from the sibling geometry.ts; the runtime loads the
 * prebuilt geometry.js.
 * @deprecated remove once exported from @cell-auto/game-of-life-engine
 */
export { gridContainsGrid } from "../../node_modules/@cell-auto/game-of-life-engine/src/geometry/geometry.js";

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export class EngineNext extends Engine implements IEngineNext {
  #listeners = new Set<EmptyCallback>();

  subscribe = (listener: EmptyCallback): EmptyCallback => {
    this.#listeners.add(listener);
    return () => void this.#listeners.delete(listener);
  };

  getSnapshot = (): IGrid => {
    return this.presentGeneration;
  };

  tick = (): void => {
    this.evolveGrid();
    for (const listener of this.#listeners) listener();
  };
}

/**
 * @deprecated use implementation from @cell-auto/game-of-life-engine
 */
export class GridNext extends Grid implements IGridNext {
  static fromGrid = (grid: IGrid): GridNext => {
    const cellKeys: CellKey[] = grid.liveCells.map(
      (cell) => `${cell.x},${cell.y}` as const,
    );
    const liveCells: LiveCells = new Set(cellKeys);
    return new GridNext({
      gridSize: grid.gridSize,
      liveCells,
      mode: grid.mode,
    });
  };

  /**
   * An alternative to `clone` could be `writeGrid`
   * that returns a new instance instead of mutating this
   */
  clone = (): IGridNext => {
    const cellKeys: CellKey[] = this.liveCells.map(
      (cell) => `${cell.x},${cell.y}` as const,
    );
    const liveCells: LiveCells = new Set(cellKeys);

    return new GridNext({
      gridSize: this.gridSize,
      liveCells,
      mode: this.mode,
    });
  };

  /**
   * @todo Implement caching to have a stable reference and avoid generating and sorting an array every call
   * @todo At the moment the grid mode is omitted from the serialization
   */
  serialize = (): string => {
    // TODO consider caching
    return this.liveCells
      .toSorted(comparePoints)
      .map((point) => pointToCellKey(point))
      .join(KEY_SEPARATOR);
  };

  get liveCellsNext(): LiveCellsNext {
    const internal = this.liveCells;
    return internal.map((point) => pointToCellKey(point));
  }

  get snapshot(): WorldSnapshot {
    return {
      gridSize: this.gridSize,
      liveCells: this.liveCellsNext,
    };
  }

  static fromWorldSnapshot({
    worldSnapshot,
    gridMode,
  }: WorldSnapshotConstructorProps): IGridNext {
    const { liveCells, gridSize } = worldSnapshot;
    return new GridNext({
      liveCells: new Set(liveCells),
      gridSize,
      mode: gridMode,
    });
  }
}

export const gridSizeToString = (s: GridSize) => `(${s.w}x${s.h})`;

export const pointToString = (p: Point) => `(${p.x};${p.y})`;
