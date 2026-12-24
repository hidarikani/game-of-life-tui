import type { Props } from "./types.ts";

import { useEffect } from "react";

import { Box, Text } from "ink";

import { useGridStack } from "../../../../../context/engine/useGridStack.ts";
import { parseIssues } from "../../../../../shared.ts";
import { useAppSelector } from "../../../../../store/hooks.ts";
import { selectRender } from "../../../../../store/patternWizard/patternWizardSlice.ts";
import { Empty } from "../../../../empty/empty.tsx";

export const Grid = ({ local, onSnapshot }: Props) => {
  const worldRender = useAppSelector(selectRender);

  const { boxRef, worldSnapshot, worldSize, issues } = useGridStack({
    local,
  });

  useEffect(() => {
    if (worldSnapshot === null) return;

    onSnapshot(worldSnapshot, worldSize);
  }, [onSnapshot, worldSize, worldSnapshot]);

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
