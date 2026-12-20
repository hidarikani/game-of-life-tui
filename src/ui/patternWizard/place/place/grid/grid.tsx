import type { GridNestingIssue } from "../../../../../schema/gridNesting/types.ts";
import type { Props } from "./types.ts";

import { Box, Text } from "ink";
import { getDotPath } from "valibot";

import { useGridStack } from "../../../../../context/engine/useGridStack.ts";
import { Empty } from "../../../../empty/empty.tsx";
import { UNMEASURED } from "../../../../layout/messages.ts";

const parseIssues = (issues: GridNestingIssue[]): string[] =>
  issues.map((issue) => {
    const path = getDotPath(issue);
    return path ? `${path}: ${issue.message}` : issue.message;
  });

export const Grid = ({ local }: Props) => {
  const { boxRef, snapshot, issues } = useGridStack({ local });

  let content = <Empty>{UNMEASURED}</Empty>;

  if (issues.length > 0) {
    content = <Empty>{parseIssues(issues)}</Empty>;
  } else if (snapshot !== null) {
    content = <Text wrap="truncate">{snapshot.toString()}</Text>;
  }

  return (
    <Box width="100%" height="100%" ref={boxRef} overflow="hidden">
      {content}
    </Box>
  );
};
