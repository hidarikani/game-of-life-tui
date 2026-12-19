import type {
  CellKey,
  GridMode,
  GridSize,
} from "@cell-auto/game-of-life-engine";

export interface SerializableWorldSnapshot {
  gridSize: GridSize;
  /**
   * Avoiding a Set because it isn't serializable
   */
  liveCells: CellKey[];
}

export interface WorldSnapshotPrepared {
  payload: SerializableWorldSnapshot;
}

export interface SliceState {
  worldSnapshot: SerializableWorldSnapshot | null;
  gridMode: GridMode;
}
