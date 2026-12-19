import type { IGridNext } from "../../next/types.ts";
import type { EmptyCallback } from "../../types.ts";
import type {
  GridMode,
  GridSize,
  IGrid,
  Point,
} from "@cell-auto/game-of-life-engine";
import type { ReactNode } from "react";

export interface PatternProps {
  patternOffset: Point;
  patternGeneration: IGrid;
}

export interface GenerationProps {
  gridSize: GridSize;
  gridMode: GridMode;
  patternProps?: PatternProps;
}

export interface EngineContext {
  currentGeneration: string;
  tick: EmptyCallback;
}

export interface EngineStoreProviderProps {
  firstGeneration: IGridNext;
  children: ReactNode;
}

export interface EngineProviderProps {
  children: ReactNode;
}

export interface UseEngineProps {
  world?: IGridNext;
}

export interface UseGridStackProps {
  local: IGrid;
}
