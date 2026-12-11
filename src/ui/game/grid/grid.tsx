import { useEffect } from "react";

import { Box, Text } from "ink";

import { useEngine } from "../../../context/engine/engine";
import { Empty } from "../../empty/empty";
import { UNMEASURED } from "../../layout/messages";
import type { Props } from "./types";

export const Grid = ({ onMeasure }: Props) => {
  const { boxRef, snapshot, gridSize } = useEngine();

  useEffect(() => {
    if (gridSize === null) return;

    onMeasure(gridSize);
  }, [gridSize, onMeasure]);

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
