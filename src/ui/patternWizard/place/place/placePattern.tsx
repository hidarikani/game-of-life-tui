import type { Props } from "./types.ts";

import { useCallback, useMemo } from "react";

import { Box, Text } from "ink";

import { gridSizeToString, pointToString } from "../../../../next/next.ts";
import { useAppSelector } from "../../../../store/hooks.ts";
import {
  selectOffset,
  selectOutSnap,
} from "../../../../store/patternWizard/patternWizardSlice.ts";
import { Description } from "../../../description/description.tsx";
import { Details } from "../../../details/details.tsx";
import { Heading } from "../../../heading/heading.tsx";
import { GAP, PADDING } from "../../../layout/constants.ts";
import {
  CYCLE_FOCUS_HINT,
  QUIT_APP_HINT,
  UNMEASURED,
} from "../../../layout/messages.ts";
import { Button } from "../../button/Button.tsx";
import { CANCEL, HEADING as WIZARD_HEADING } from "../../wizard/messages.ts";
import { Grid } from "./grid/grid.tsx";
import {
  genMsgOffset,
  genMsgSize,
  HINT_HEADING,
  INSTRUCTIONS,
  OFFSET_HINT,
  PLACEMENT_DETAIL_HEADING,
  STEP,
  HEADING as STEP_HEADING,
  SUBMIT,
} from "./messages.ts";

export function PlacePattern({ grid, onCancel, onSubmit }: Props) {
  const offset = useAppSelector(selectOffset);
  const worldSnapshot = useAppSelector(selectOutSnap);

  const worldSizeRender = useMemo(() => {
    if (worldSnapshot === null) {
      return UNMEASURED;
    }

    return genMsgSize(gridSizeToString(worldSnapshot.gridSize));
  }, [worldSnapshot]);

  const offsetRender = genMsgOffset(pointToString(offset));

  const isSubmitDisabled = worldSnapshot === null;

  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  const handleSubmit = useCallback(() => {
    if (worldSnapshot === null) return;
    onSubmit(worldSnapshot);
  }, [onSubmit, worldSnapshot]);

  const heading = `${WIZARD_HEADING} / ${STEP_HEADING}`;

  return (
    <Box height="100%" flexDirection="column" gap={GAP}>
      <Box flexDirection="column">
        <Heading message={heading} />
        <Description>{INSTRUCTIONS}</Description>
      </Box>
      <Box flexGrow={1}>
        <Grid local={grid} />
      </Box>
      <Box padding={PADDING} gap={GAP} flexDirection="column">
        <Box gap={GAP}>
          <Button label={CANCEL} onPress={handleCancel}></Button>
          <Button
            label={SUBMIT}
            onPress={handleSubmit}
            isDisabled={isSubmitDisabled}
          ></Button>
        </Box>
        <Details heading={PLACEMENT_DETAIL_HEADING}>
          {worldSizeRender}
          {offsetRender}
        </Details>
        <Details heading={HINT_HEADING}>
          {QUIT_APP_HINT}
          {CYCLE_FOCUS_HINT}
          {OFFSET_HINT}
        </Details>
        <Box>
          <Text dimColor>{STEP}</Text>
        </Box>
      </Box>
    </Box>
  );
}
