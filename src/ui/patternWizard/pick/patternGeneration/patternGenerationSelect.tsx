import { useCallback } from "react";

import { Select } from "@inkjs/ui";
import { Box, Text, useFocus } from "ink";

import { usePatternLib } from "../../../../context/pattern/pattern.tsx";
import { Heading } from "../../../heading/heading.tsx";
import { MAX_SELECT_WIDTH } from "../../wizard/constants.ts";
import { EMPTY, SELECT_HEADING } from "./messages.ts";
import type { Props } from "./types.ts";

export function PatternGenerationSelect({ patternKey, onChange }: Props) {
  const { isFocused } = useFocus();
  const isSelectDisabled = !isFocused;
  const patternLib = usePatternLib();

  const patternGenerationOptions = [];
  if (patternKey !== null) {
    const pattern = patternLib.getPatternByKey(patternKey);

    if (pattern !== null) {
      for (let i = 0; i < pattern.generations.length; i++) {
        patternGenerationOptions.push({ label: `${i + 1}`, value: `${i}` });
      }
    }
  }

  const handleChange = useCallback(
    (patternGeneration: string) => onChange(Number.parseInt(patternGeneration)),
    [onChange],
  );

  const emptyState = <Text>{EMPTY}</Text>;
  const select = (
    <Select
      options={patternGenerationOptions}
      onChange={handleChange}
      isDisabled={isSelectDisabled}
    />
  );

  const isEmpty = patternKey === null;
  const final = isEmpty ? emptyState : select;

  return (
    <Box flexDirection="column">
      <Heading level={2} isFocused={isFocused} message={SELECT_HEADING} />
      <Box maxWidth={MAX_SELECT_WIDTH} borderStyle="round">
        {final}
      </Box>
    </Box>
  );
}
