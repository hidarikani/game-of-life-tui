import { useCallback, useState } from "react";

import type { GridSize } from "@cell-auto/game-of-life-engine";
import { Box } from "ink";

import { Description } from "../description/description.tsx";
import { Heading } from "../heading/heading.tsx";
import { Hints } from "../hints/hints.tsx";
import { GAP, PADDING } from "../layout/constants.ts";
import { CYCLE_FOCUS_HINT, QUIT_APP_HINT } from "../layout/messages.ts";
import { Grid } from "../grid/grid.tsx";
import {
  ADD_PATTERN_HINT,
  DESCRIPTION,
  genMsgGridSize,
  HEADING,
  TICK_HINT,
} from "./messages.ts";

export function Game() {
  const [dim, setDim] = useState("");

  const handleMeasure = useCallback((gridSize: GridSize) => {
    setDim(genMsgGridSize(gridSize));
  }, []);

  return (
    <Box height="100%" flexDirection="column" gap={GAP}>
      <Box flexDirection="column">
        <Heading message={HEADING} />
        <Description>{DESCRIPTION}</Description>
      </Box>
      <Box flexGrow={1}>
        <Grid onMeasure={handleMeasure} />
      </Box>
      <Box flexDirection="column" padding={PADDING}>
        <Hints>{dim}</Hints>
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
