import type { IGridNext } from "../../next/types.ts";
import type { UseGridStackProps } from "./types.ts";
import type { GridSize } from "@cell-auto/game-of-life-engine";
import type { DOMElement } from "ink";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useBoxMetrics, useInput } from "ink";
import { safeParse } from "valibot";

import { GridNext } from "../../next/next.ts";
import { GridNestingSchema } from "../../schema/gridNesting/gridNesting.ts";
import { parseIssues } from "../../shared.ts";
import {
  selectGridMode,
  selectWorldSnapshot,
} from "../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppDispatch, useAppSelector } from "../../store/hooks.ts";
import {
  dispatchIssues,
  dispatchOffset,
  dispatchOutSnap,
  dispatchRender,
} from "../../store/patternWizard/patternWizardSlice.ts";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export const useGridStack = ({ local }: UseGridStackProps) => {
  const boxRef = useRef<DOMElement | null>(null);
  const { width, height, hasMeasured } = useBoxMetrics(boxRef);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const dispatch = useAppDispatch();
  const worldSnapshot = useAppSelector(selectWorldSnapshot);
  const gridMode = useAppSelector(selectGridMode);

  const boundSize = useMemo<GridSize | null>(
    () => (hasMeasured ? { w: Math.floor(width / 2), h: height } : null),
    [hasMeasured, width, height],
  );

  const worldSize = useMemo<GridSize | null>(() => {
    if (worldSnapshot === null) {
      if (boundSize === null) {
        return null;
      } else {
        return boundSize;
      }
    } else {
      return worldSnapshot.gridSize;
    }
  }, [boundSize, worldSnapshot]);
  const localSize = local.gridSize;

  const issues: readonly string[] = useMemo(() => {
    const nestingValidation = safeParse(GridNestingSchema, {
      boxSize: boundSize,
      worldSize,
      localSize,
    });

    if (nestingValidation.success) {
      return [];
    }
    return parseIssues(nestingValidation.issues);
  }, [boundSize, localSize, worldSize]);

  const movePlacement = useCallback(
    (dx: number, dy: number) => {
      if (local === undefined || worldSize === null) return;

      const localSize = local.gridSize;
      // The engine rejects a pattern that would extend past the grid, and
      // silently accepts negative offsets, so clamp to the valid range here.
      const newOffsetX = clamp(offsetX + dx, 0, worldSize.w - localSize.w);
      const newOffsetY = clamp(offsetY + dy, 0, worldSize.h - localSize.h);

      if (newOffsetX !== offsetX) {
        setOffsetX(newOffsetX);
      }
      if (newOffsetY !== offsetY) {
        setOffsetY(newOffsetY);
      }
    },
    [local, worldSize, offsetX, offsetY],
  );

  useInput((input, key) => {
    if (input === "") {
      if (key.upArrow) movePlacement(0, -1);
      else if (key.downArrow) movePlacement(0, 1);
      else if (key.leftArrow) movePlacement(-1, 0);
      else if (key.rightArrow) movePlacement(1, 0);
    }
  });

  const offset = useMemo(
    () => ({
      x: offsetX,
      y: offsetY,
    }),
    [offsetX, offsetY],
  );

  const snapshot: IGridNext | null = useMemo(() => {
    if (boundSize === null || worldSize === null || issues.length > 0) {
      return null;
    }

    let world;

    if (worldSnapshot === null) {
      world = new GridNext({ gridSize: worldSize });
    } else {
      world = GridNext.fromWorldSnapshot({ worldSnapshot, gridMode });
    }

    world.writeGrid({ inner: local, offset });
    return world;
  }, [
    boundSize,
    worldSize,
    issues.length,
    worldSnapshot,
    local,
    offset,
    gridMode,
  ]);

  useEffect(() => {
    if (snapshot === null) {
      return;
    }
    dispatch(dispatchRender(snapshot?.toString()));
  }, [dispatch, snapshot]);

  useEffect(() => {
    dispatch(dispatchOffset(offset));
  }, [dispatch, offset]);

  useEffect(() => {
    if (snapshot === null) {
      return;
    }

    dispatch(dispatchOutSnap(snapshot.snapshot));
  }, [dispatch, snapshot]);

  useEffect(() => {
    if (issues === null) {
      return;
    }

    dispatch(dispatchIssues(issues));
  }, [dispatch, issues]);

  return useMemo(
    () => ({
      boxRef,
    }),
    [],
  );
};
