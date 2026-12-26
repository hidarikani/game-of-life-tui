import type { Props } from "./types.ts";

import { Box, Text } from "ink";

import { useGridStack } from "../../../../../context/engine/useGridStack.ts";
import { useAppSelector } from "../../../../../store/hooks.ts";
import {
  selectIssues,
  selectRender,
} from "../../../../../store/patternWizard/patternWizardSlice.ts";
import { Empty } from "../../../../empty/empty.tsx";

export const Grid = ({ local }: Props) => {
  const worldRender = useAppSelector(selectRender);
  const issues = useAppSelector(selectIssues);

  const { boxRef } = useGridStack({
    local,
  });

  let content;

  if (issues.length > 0) {
    content = <Empty>{[...issues]}</Empty>;
  } else {
    content = <Text wrap="truncate">{worldRender}</Text>;
  }

  return (
    <Box width="100%" height="100%" ref={boxRef} overflow="hidden">
      {content}
    </Box>
  );
};
