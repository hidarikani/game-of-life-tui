import { Box, Text } from "ink";

import { parseTextChildren } from "../../shared.ts";
import { GAP } from "../layout/constants.ts";
import type { Props } from "./types.ts";

export function Empty({ children }: Props) {
  const textChildren = parseTextChildren(children);
  return (
    <Box flexDirection="column" gap={GAP}>
      {textChildren.map((child) => (
        <Text key={child} dimColor>
          {child}
        </Text>
      ))}
    </Box>
  );
}
