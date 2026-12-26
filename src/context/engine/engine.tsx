import type { IEngineNext, IGridNext } from "../../next/types.ts";
import type { GenerationProps } from "./types.ts";
import type { IGrid } from "@cell-auto/game-of-life-engine";

import { EngineNext, GridNext } from "../../next/next.ts";

export function makeGeneration({
  patternProps,
  gridSize,
  gridMode,
}: GenerationProps): IGridNext {
  const firstGeneration = new GridNext({
    gridSize,
    mode: gridMode,
  });

  if (patternProps !== undefined) {
    const { patternOffset, patternGeneration } = patternProps;
    firstGeneration.writeGrid({
      inner: patternGeneration,
      offset: patternOffset,
    });
  }

  return firstGeneration;
}

export function makeEngine(firstGeneration: IGrid): IEngineNext {
  return new EngineNext({
    firstGeneration,
  });
}
