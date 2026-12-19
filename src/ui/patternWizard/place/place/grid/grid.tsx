import type { Props } from "./types.ts";

import { Box, Text } from "ink";

import { useGridStack } from "../../../../../context/engine/useGridStack.ts";
import { Empty } from "../../../../empty/empty.tsx";
import { UNMEASURED } from "../../../../layout/messages.ts";

export const Grid = ({ local }: Props) => {
  const { boxRef, snapshot, issues } = useGridStack({ local });

  let content = <Empty>{UNMEASURED}</Empty>;

  if (issues.length > 0) {
    content = <Empty>{issues.map((issue) => issue.message)}</Empty>;
  } else if (snapshot !== null) {
    content = <Text wrap="truncate">{snapshot.toString()}</Text>;
  }

  return (
    <Box width="100%" height="100%" ref={boxRef} overflow="hidden">
      {content}
    </Box>
  );
};
