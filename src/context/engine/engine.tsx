import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";
import { useBoxMetrics, useInput, type DOMElement } from "ink";

import { EngineNext, GridNext } from "../../next/next.ts";
import type { IEngineNext, IGridNext } from "../../next/types.ts";
import { selectGridMode } from "../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppSelector } from "../../store/hooks.ts";
import { KEY_TICK } from "../../ui/layout/constants.ts";
import type { GenerationProps } from "./types.ts";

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
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export function useEngine(patternGeneration?: IGrid) {
  const boxRef = useRef<DOMElement | null>(null);
  const engineRef = useRef<IEngineNext | null>(null);
  const { width, height, hasMeasured } = useBoxMetrics(boxRef);
  const gridMode = useAppSelector(selectGridMode);
  const [snapshot, setSnapshot] = useState<IGrid | null>(null);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);

  const gridSize = useMemo<GridSize | null>(
    () => (hasMeasured ? { w: Math.floor(width / 2), h: height } : null),
    [hasMeasured, width, height],
  );

  const tick = useCallback(() => {
    const engine = engineRef.current;
    if (engine !== null) {
      engine.evolveGrid();
      setSnapshot(engine.presentGeneration);
    }
  }, []);

  const movePlacement = useCallback(
    (dx: number, dy: number) => {
      if (patternGeneration === undefined || gridSize === null) return;

      const innerSize = patternGeneration.gridSize;
      // The engine rejects a pattern that would extend past the grid, and
      // silently accepts negative offsets, so clamp to the valid range here.
      const newOffsetX = clamp(offsetX + dx, 0, gridSize.w - innerSize.w);
      const newOffsetY = clamp(offsetY + dy, 0, gridSize.h - innerSize.h);

      if (newOffsetX !== offsetX) {
        setOffsetX(newOffsetX);
      }
      if (newOffsetY !== offsetY) {
        setOffsetY(newOffsetY);
      }
    },
    [gridSize, offsetX, offsetY, patternGeneration],
  );

  useInput((input, key) => {
    // Special keys arrive as their own event with an empty input string.
    if (input === "") {
      if (key.upArrow) movePlacement(0, -1);
      else if (key.downArrow) movePlacement(0, 1);
      else if (key.leftArrow) movePlacement(-1, 0);
      else if (key.rightArrow) movePlacement(1, 0);
    }

    // Printable keys can arrive batched in one chunk (typed during startup,
    // or pasted), with Enter embedded as a literal newline, so handle each
    // character against the state the previous character produced — the way
    // the old one-byte read loop did.
    for (const ch of input) {
      if (ch === KEY_TICK.LOWER || ch === KEY_TICK.UPPER) {
        tick();
      }
    }
  });

  useEffect(() => {
    if (gridSize === null) return;

    let patternProps;

    if (patternGeneration !== undefined) {
      patternProps = {
        patternGeneration,
        patternOffset: { x: offsetX, y: offsetY },
      };
    }

    const firstGeneration = makeGeneration({
      patternProps,
      gridSize,
      gridMode,
    });

    engineRef.current = new EngineNext({
      firstGeneration,
    });

    setSnapshot(engineRef.current.presentGeneration);
  }, [gridSize, patternGeneration, gridMode, offsetX, offsetY]);

  return useMemo(
    () => ({
      gridSize,
      snapshot,
      boxRef,
    }),
    [gridSize, snapshot],
  );
}
