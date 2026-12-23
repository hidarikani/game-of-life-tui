import type { Props } from "./types.ts";

import { Box, Text } from "ink";

import { parseTextChildren } from "../../shared.ts";
import { HINT_SEPARATOR } from "./constants.ts";

export function Details({ heading: title, children }: Props) {
  const textChildren = parseTextChildren(children);
  return (
    <Box>
      <Text bold>{`${title}: `}</Text>
      <Text wrap="truncate" dimColor>
        {textChildren.join(HINT_SEPARATOR)}
      </Text>
    </Box>
  );
}
