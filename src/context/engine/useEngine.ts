import type { IEngineNext } from "../../next/types.ts";
import type { UseEngineProps } from "./types.ts";
import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";
import type { DOMElement } from "ink";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useBoxMetrics, useInput } from "ink";

import { EngineNext, GridNext } from "../../next/next.ts";
import { selectGridMode } from "../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppSelector } from "../../store/hooks.ts";
import { KEY_TICK } from "../../ui/layout/constants.ts";

export function useEngine({ world }: UseEngineProps) {
  const boxRef = useRef<DOMElement | null>(null);
  const engineRef = useRef<IEngineNext | null>(null);
  const { width, height, hasMeasured } = useBoxMetrics(boxRef);
  const gridMode = useAppSelector(selectGridMode);
  const [snapshot, setSnapshot] = useState<IGrid | null>(null);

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

  useInput((input) => {
    for (const ch of input) {
      if (ch === KEY_TICK.LOWER || ch === KEY_TICK.UPPER) {
        tick();
      }
    }
  });

  useEffect(() => {
    if (gridSize === null) return;

    let firstGeneration: IGrid;

    if (world === undefined) {
      firstGeneration = new GridNext({ gridSize });
    } else {
      firstGeneration = world.clone();
    }

    engineRef.current = new EngineNext({
      firstGeneration,
    });

    setSnapshot(engineRef.current.presentGeneration);
  }, [gridSize, gridMode, world]);

  return useMemo(
    () => ({
      gridSize,
      snapshot,
      boxRef,
    }),
    [gridSize, snapshot],
  );
}
