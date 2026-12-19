import type { GridNestingIssue } from "../../schema/gridNesting/types.ts";
import type { UseGridStackProps } from "./types.ts";
import type { GridSize, IGrid } from "@cell-auto/game-of-life-engine";
import type { DOMElement } from "ink";

import { useCallback, useMemo, useRef, useState } from "react";

import { Grid } from "@cell-auto/game-of-life-engine";
import { useBoxMetrics, useInput } from "ink";
import { safeParse } from "valibot";

import { GridNestingSchema } from "../../schema/gridNesting/gridNesting.ts";
import { selectWorldSnapshotSet } from "../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppSelector } from "../../store/hooks.ts";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export const useGridStack = ({ local }: UseGridStackProps) => {
  const boxRef = useRef<DOMElement | null>(null);
  const { width, height, hasMeasured } = useBoxMetrics(boxRef);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const worldSnapshot = useAppSelector(selectWorldSnapshotSet);

  const worldSize = useMemo(() => {
    if (worldSnapshot === null) {
      return { w: width, h: height };
    } else {
      return { w: worldSnapshot.gridSize.w, h: worldSnapshot.gridSize.h };
    }
  }, [height, width, worldSnapshot]);
  const localSize = local.gridSize;

  const boxSize = useMemo<GridSize | null>(
    () => (hasMeasured ? { w: Math.floor(width / 2), h: height } : null),
    [hasMeasured, width, height],
  );

  const issues: GridNestingIssue[] = useMemo(() => {
    const nestingValidation = safeParse(GridNestingSchema, {
      boxSize,
      worldSize,
      localSize,
    });

    if (nestingValidation.success) {
      return [];
    } else {
      return nestingValidation.issues;
    }
  }, [boxSize, localSize, worldSize]);

  const movePlacement = useCallback(
    (dx: number, dy: number) => {
      if (local === undefined || boxSize === null) return;

      const localSize = local.gridSize;
      // The engine rejects a pattern that would extend past the grid, and
      // silently accepts negative offsets, so clamp to the valid range here.
      const newOffsetX = clamp(offsetX + dx, 0, boxSize.w - localSize.w);
      const newOffsetY = clamp(offsetY + dy, 0, boxSize.h - localSize.h);

      if (newOffsetX !== offsetX) {
        setOffsetX(newOffsetX);
      }
      if (newOffsetY !== offsetY) {
        setOffsetY(newOffsetY);
      }
    },
    [boxSize, offsetX, offsetY, local],
  );

  useInput((input, key) => {
    if (input === "") {
      if (key.upArrow) movePlacement(0, -1);
      else if (key.downArrow) movePlacement(0, 1);
      else if (key.leftArrow) movePlacement(-1, 0);
      else if (key.rightArrow) movePlacement(1, 0);
    }
  });

  const snapshot: IGrid | null = useMemo(() => {
    if (worldSnapshot === null || issues?.length > 0) {
      return null;
    }

    const offset = {
      x: offsetX,
      y: offsetY,
    };

    const world = new Grid(worldSnapshot);

    world.writeGrid({ inner: local, offset });
    // Returning a mutated input prop is a bad design decision
    // writeGrid should return a new grid
    return world;
  }, [issues?.length, offsetX, offsetY, worldSnapshot, local]);

  return useMemo(
    () => ({
      boxRef,
      issues,
      snapshot,
    }),
    [issues, snapshot],
  );
};
