import type { GridSize } from "@cell-auto/game-of-life-engine";

import { useCallback, useState } from "react";

import { Box } from "ink";

import { gridSizeToString } from "../../next/next.ts";
import { Description } from "../description/description.tsx";
import { Details } from "../details/details.tsx";
import { Grid } from "../grid/grid.tsx";
import { Heading } from "../heading/heading.tsx";
import { GAP, PADDING } from "../layout/constants.ts";
import { CYCLE_FOCUS_HINT, QUIT_APP_HINT } from "../layout/messages.ts";
import {
  ADD_PATTERN_HINT,
  DESCRIPTION,
  ENGINE_DETAIL_HEADING,
  genMsgWorldSize,
  HEADING,
  HINT_HEADING,
  TICK_HINT,
} from "./messages.ts";

export function Game() {
  const [worldSize, setWorldSize] = useState("");

  const handleMeasure = useCallback((gridSize: GridSize) => {
    setWorldSize(genMsgWorldSize(gridSizeToString(gridSize)));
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
      <Box flexDirection="column" padding={PADDING} gap={GAP}>
        <Details heading={ENGINE_DETAIL_HEADING}>{worldSize}</Details>
        <Details heading={HINT_HEADING}>
          {QUIT_APP_HINT}
          {CYCLE_FOCUS_HINT}
          {TICK_HINT}
          {ADD_PATTERN_HINT}
        </Details>
      </Box>
    </Box>
  );
}
