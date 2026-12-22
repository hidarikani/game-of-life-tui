import type { IEngineNext } from "../../../next/types.ts";
import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";
import type { DOMElement } from "ink";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useBoxMetrics, useInput } from "ink";
import { safeParse } from "valibot";

import { EngineNext, GridNext } from "../../../next/next.ts";
import { GridNestingSchema } from "../../../schema/gridNesting/gridNesting.ts";
import {
  selectGridMode,
  selectWorldSnapshotSet,
} from "../../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppSelector } from "../../../store/hooks.ts";
import { KEY_TICK } from "../../../ui/layout/constants.ts";

export function useEngine() {
  const boxRef = useRef<DOMElement | null>(null);
  const engineRef = useRef<IEngineNext | null>(null);
  const { width, height, hasMeasured } = useBoxMetrics(boxRef);
  const worldSnapshot = useAppSelector(selectWorldSnapshotSet);
  const gridMode = useAppSelector(selectGridMode);
  const [worldRender, setWorldRender] = useState<string | null>(null);

  const boundSize = useMemo<GridSize | null>(
    () => (hasMeasured ? { w: Math.floor(width / 2), h: height } : null),
    [hasMeasured, width, height],
  );

  const worldSize = useMemo<GridSize | null>(() => {
    if (worldSnapshot === null) {
      if (boundSize === null) {
        return null;
      }
      return boundSize;
    }

    return worldSnapshot.gridSize;
  }, [boundSize, worldSnapshot]);

  const issues = useMemo(() => {
    const nestingValidation = safeParse(GridNestingSchema, {
      boxSize: boundSize,
      worldSize,
    });

    if (nestingValidation.success) {
      return [];
    }
    return nestingValidation.issues;
  }, [boundSize, worldSize]);

  const tick = useCallback(() => {
    const engine = engineRef.current;
    if (engine !== null) {
      engine.evolveGrid();
      setWorldRender(engine.presentGeneration.toString());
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
    if (boundSize === null || worldSize === null || issues.length > 0) {
      return;
    }

    let firstGeneration: IGrid;

    if (worldSnapshot === null) {
      firstGeneration = new GridNext({ gridSize: worldSize, mode: gridMode });
    } else {
      firstGeneration = new GridNext({
        ...worldSnapshot,
        mode: gridMode,
      });
    }

    engineRef.current = new EngineNext({
      firstGeneration,
    });

    setWorldRender(engineRef.current.presentGeneration.toString());
  }, [boundSize, worldSize, issues.length, worldSnapshot, gridMode]);

  return useMemo(
    () => ({
      boxRef,
      issues,
      worldRender,
      worldSize,
    }),
    [issues, worldRender, worldSize],
  );
}
