import type { WorldSnapshot } from "../../../../next/types.ts";
import type { Props } from "./types.ts";
import type { GridSize } from "@cell-auto/game-of-life-engine";

import { useCallback, useState } from "react";

import { Box, Text } from "ink";

import { gridSizeToString, pointToString } from "../../../../next/next.ts";
import { useAppSelector } from "../../../../store/hooks.ts";
import { selectOffset } from "../../../../store/patternWizard/patternWizardSlice.ts";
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
  const [worldSnapshot, setWorldSnapshot] = useState<WorldSnapshot | null>(
    null,
  );
  const [worldSize, setWorldSize] = useState<GridSize | null>(null);

  const worldSizeRender =
    worldSize === null ? UNMEASURED : gridSizeToString(worldSize);

  const offsetRender = genMsgOffset(pointToString(offset));

  const handleSnapshot = useCallback(
    (worldSnapshot: WorldSnapshot | null, worldSize: GridSize | null) => {
      setWorldSnapshot(worldSnapshot);
      setWorldSize(worldSize);
    },
    [],
  );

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
        <Grid local={grid} onSnapshot={handleSnapshot} />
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
