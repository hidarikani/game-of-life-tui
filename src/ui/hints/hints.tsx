import { Box, Text } from "ink";
import type { Props } from "./types.ts";
import { CONTROLS } from "./messages.ts";
import { HINT_SEPARATOR } from "./constants.ts";
import { parseTextChildren } from "../../shared.ts";

export function Hints({ children }: Props) {
  const textChildren = parseTextChildren(children);
  return (
    <Box>
      <Text wrap="truncate" dimColor>
        {CONTROLS}
        {textChildren.join(HINT_SEPARATOR)}
      </Text>
    </Box>
  );
}
