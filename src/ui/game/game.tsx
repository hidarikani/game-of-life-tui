import { Box, Text } from "ink";

import { useEngine } from "../../context/engine/engine.tsx";
import { Description } from "../description/description.tsx";
import { Empty } from "../empty/empty.tsx";
import { Heading } from "../heading/heading.tsx";
import { Hints } from "../hints/hints.tsx";
import { GAP, PADDING } from "../layout/constants.ts";
import {
  CYCLE_FOCUS_HINT,
  QUIT_APP_HINT,
  UNMEASURED,
} from "../layout/messages.ts";
import {
  ADD_PATTERN_HINT,
  DESCRIPTION,
  HEADING,
  TICK_HINT,
} from "./messages.ts";

export function Game() {
  const { snapshot } = useEngine();

  let content = <Empty>{UNMEASURED}</Empty>;

  if (snapshot !== null) {
    content = <Text>{snapshot.toString()}</Text>;
  }
  return (
    <Box height="100%" flexDirection="column" gap={GAP}>
      <Box flexDirection="column">
        <Heading message={HEADING} />
        <Description>{DESCRIPTION}</Description>
      </Box>
      <Box flexGrow={1}>{content}</Box>
      <Box padding={PADDING}>
        <Hints>
          {QUIT_APP_HINT}
          {CYCLE_FOCUS_HINT}
          {TICK_HINT}
          {ADD_PATTERN_HINT}
        </Hints>
      </Box>
    </Box>
  );
}
