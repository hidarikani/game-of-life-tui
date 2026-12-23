import type { WorldSnapshot } from "../../../../next/types.ts";
import type { Props } from "./types.ts";
import type { GridSize, Point } from "@cell-auto/game-of-life-engine";

import { useCallback, useState } from "react";

import { Box, Text } from "ink";

import { ORIGIN } from "../../../../next/constants.ts";
import { gridSizeToString, pointToString } from "../../../../next/next.ts";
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
  HINT_HEADING,
  INSTRUCTIONS,
  OFFSET_HINT,
  PLACEMENT_DETAIL_HEADING,
  STEP,
  HEADING as STEP_HEADING,
  SUBMIT,
} from "./messages.ts";

export function PlacePattern({ grid, onCancel, onSubmit }: Props) {
  const heading = `${WIZARD_HEADING} / ${STEP_HEADING}`;
  const [worldSnapshot, setWorldSnapshot] = useState<WorldSnapshot | null>(
    null,
  );
  const [worldSize, setWorldSize] = useState<GridSize | null>(null);
  const [offset, setOffset] = useState<Point>(ORIGIN);

  const worldSizeRender =
    worldSize === null ? UNMEASURED : gridSizeToString(worldSize);

  const offsetRender = pointToString(offset);

  const handleSnapshot = useCallback(
    (
      worldSnapshot: WorldSnapshot | null,
      worldSize: GridSize | null,
      offset: Point,
    ) => {
      setWorldSnapshot(worldSnapshot);
      setWorldSize(worldSize);
      setOffset(offset);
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
