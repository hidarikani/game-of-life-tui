import type { Props } from "./types.ts";

import { useEffect } from "react";

import { Box, Text } from "ink";

import { useEngine } from "../../context/engine/engine/useEngine.ts";
import { parseIssues } from "../../shared.ts";
import { Empty } from "../empty/empty.tsx";

export const Grid = ({ onMeasure }: Props) => {
  const { boxRef, issues, worldRender, worldSize } = useEngine();

  useEffect(() => {
    if (onMeasure === undefined || worldSize === null) {
      return;
    }

    onMeasure(worldSize);
  }, [onMeasure, worldSize]);

  let content;

  if (issues.length > 0) {
    content = <Empty>{parseIssues(issues)}</Empty>;
  } else {
    content = <Text wrap="truncate">{worldRender}</Text>;
  }

  return (
    <Box width="100%" height="100%" ref={boxRef} overflow="hidden">
      {content}
    </Box>
  );
};
