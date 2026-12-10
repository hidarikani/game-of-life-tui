import { useCallback } from "react";

import { Box, Text } from "ink";

import { useEngine } from "../../../../context/engine/engine.tsx";
import { Description } from "../../../description/description.tsx";
import { Empty } from "../../../empty/empty.tsx";
import { Heading } from "../../../heading/heading.tsx";
import { Hints } from "../../../hints/hints.tsx";
import { GAP } from "../../../layout/constants.ts";
import {
  CYCLE_FOCUS_HINT,
  QUIT_APP_HINT,
  UNMEASURED,
} from "../../../layout/messages.ts";
import { Button } from "../../button/Button.tsx";
import { CANCEL, HEADING as WIZARD_HEADING } from "../../wizard/messages.ts";
import {
  INSTRUCTIONS,
  OFFSET_HINT,
  STEP,
  HEADING as STEP_HEADING,
  SUBMIT,
} from "./messages.ts";
import type { Props } from "./types.ts";

export function PlacePattern({ grid, onCancel, onSubmit }: Props) {
  const { snapshot } = useEngine(grid);

  const isSnapshotReady = snapshot !== null;

  const heading = `${WIZARD_HEADING} / ${STEP_HEADING}`;

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  const handleSubmit = useCallback(() => {
    if (!isSnapshotReady) return;

    onSubmit(snapshot);
  }, [isSnapshotReady, onSubmit, snapshot]);

  let content = <Empty>{UNMEASURED}</Empty>;

  if (snapshot !== null) {
    content = <Text wrap="truncate">{snapshot.toString()}</Text>;
  }

  return (
    <Box height="100%" flexDirection="column" gap={GAP}>
      <Box flexDirection="column">
        <Heading message={heading} />
        <Description>{INSTRUCTIONS}</Description>
      </Box>
      <Box flexGrow={1}>{content}</Box>
      <Box gap={GAP} alignItems="center">
        <Button label={CANCEL} onPress={handleCancel}></Button>
        <Button
          label={SUBMIT}
          onPress={handleSubmit}
          isDisabled={!isSnapshotReady}
        ></Button>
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
