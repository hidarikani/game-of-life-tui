import type { GridSize } from "@cell-auto/game-of-life-engine";

import * as v from "valibot";

import { gridContainsGrid } from "../../next/next.ts";

const gridSize = () => v.object({ w: v.number(), h: v.number() });

export const GridNestingSchema = v.pipe(
  v.strictObject({
    boxSize: gridSize(),
    worldSize: gridSize(),
    localSize: v.optional(gridSize()),
  }),
  v.rawCheck(({ dataset, addIssue }) => {
    if (!dataset.typed) return;

    const input = dataset.value;
    const { boxSize, worldSize, localSize } = input;

    const fail = (
      key: "worldSize" | "localSize",
      value: GridSize,
      message: string,
    ) =>
      addIssue({
        message,
        path: [{ type: "object", origin: "value", input, key, value }],
      });

    const world = gridContainsGrid({ outer: boxSize, inner: worldSize });
    if (!world.valid) fail("worldSize", worldSize, world.message);

    if (localSize) {
      const local = gridContainsGrid({ outer: worldSize, inner: localSize });
      if (!local.valid) fail("localSize", localSize, local.message);
    }
  }),
) satisfies v.GenericSchema<{
  boxSize: GridSize;
  worldSize: GridSize;
  localSize?: GridSize;
}>;
