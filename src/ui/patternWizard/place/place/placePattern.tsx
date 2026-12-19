import type { Props } from "./types.ts";

import { useCallback } from "react";

import { Box, Text } from "ink";

import { Description } from "../../../description/description.tsx";
import { Heading } from "../../../heading/heading.tsx";
import { Hints } from "../../../hints/hints.tsx";
import { GAP } from "../../../layout/constants.ts";
import { CYCLE_FOCUS_HINT, QUIT_APP_HINT } from "../../../layout/messages.ts";
import { Button } from "../../button/Button.tsx";
import { CANCEL, HEADING as WIZARD_HEADING } from "../../wizard/messages.ts";
import { Grid } from "./grid/grid.tsx";
import {
  INSTRUCTIONS,
  OFFSET_HINT,
  STEP,
  HEADING as STEP_HEADING,
  SUBMIT,
} from "./messages.ts";

export function PlacePattern({ grid, onCancel }: Props) {
  const heading = `${WIZARD_HEADING} / ${STEP_HEADING}`;

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  const handleSubmit = useCallback(() => {
    // do nothinbg
  }, []);

  return (
    <Box height="100%" flexDirection="column" gap={GAP}>
      <Box flexDirection="column">
        <Heading message={heading} />
        <Description>{INSTRUCTIONS}</Description>
      </Box>
      <Box flexGrow={1}>
        <Grid local={grid} />
      </Box>
      <Box gap={GAP} alignItems="center">
        <Button label={CANCEL} onPress={handleCancel}></Button>
        <Button label={SUBMIT} onPress={handleSubmit}></Button>
        <Hints>
          {QUIT_APP_HINT}
          {CYCLE_FOCUS_HINT}
          {OFFSET_HINT}
        </Hints>
        <Box>
          <Text dimColor>{STEP}</Text>
        </Box>
      </Box>
    </Box>
  );
}
