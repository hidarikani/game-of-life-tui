import type { Props } from "./types.ts";

import { useEffect } from "react";

import { Box, Text } from "ink";

import { useEngine } from "../../context/engine/useEngine.ts";
import { Empty } from "../empty/empty.tsx";
import { UNMEASURED } from "../layout/messages.ts";

export const Grid = ({ onMove, onMeasure }: Props) => {
  const { boxRef, snapshot, gridSize } = useEngine({});

  useEffect(() => {
    if (onMeasure === undefined || gridSize === null) return;

    onMeasure(gridSize);
  }, [gridSize, onMeasure]);

  useEffect(() => {
    if (onMove === undefined || snapshot === null) return;

    onMove(snapshot);
  }, [onMove, snapshot]);

  let content = <Empty>{UNMEASURED}</Empty>;

  if (snapshot !== null) {
    content = <Text wrap="truncate">{snapshot.toString()}</Text>;
  }

  return (
    <Box width="100%" height="100%" ref={boxRef} overflow="hidden">
      {content}
    </Box>
  );
};
