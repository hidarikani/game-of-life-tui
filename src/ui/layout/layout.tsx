import { useCallback, useState } from "react";

import type { IGrid } from "@cell-auto/game-of-life-engine";
import { Box, useApp, useInput, useWindowSize } from "ink";

import { setLiveCells } from "../../store/firstGeneration/firstGenerationSlice.ts";
import { useAppDispatch } from "../../store/hooks.ts";
import { Game } from "../game/game.tsx";
import { PatternWizard } from "../patternWizard/wizard/patternWizard.tsx";
import { KEY_QUIT, KEY_WIZARD, VIEWS } from "./constants.ts";
import { genErrUnknownView } from "./messages.ts";
import type { View } from "./types.ts";

export function Layout() {
  const [view, setView] = useState<View>(VIEWS.GAME);

  const dispatch = useAppDispatch();
  const { exit } = useApp();

  const { columns, rows } = useWindowSize();

  useInput((input, _key) => {
    // Special keys arrive as their own event with an empty input string.
    if (input === "") {
      // do nothing
    }

    // Printable keys can arrive batched in one chunk (typed during startup,
    // or pasted), with Enter embedded as a literal newline, so handle each
    // character against the state the previous character produced — the way
    // the old one-byte read loop did.
    for (const ch of input) {
      if (ch === KEY_QUIT.LOWER || ch === KEY_QUIT.UPPER) {
        exit();
        return;
      }
      if (view === VIEWS.GAME) {
        if (ch === KEY_WIZARD.LOWER || ch === KEY_WIZARD.UPPER) {
          setView(VIEWS.PATTERN_WIZARD);
        }
      }
    }
  });

  const handlePatternWizardCancel = useCallback(() => {
    setView(VIEWS.GAME);
  }, []);

  const handlePatternWizardSubmit = useCallback(
    (grid: IGrid) => {
      const liveCells = grid.liveCells;
      dispatch(setLiveCells([...liveCells]));
      setView(VIEWS.GAME);
    },
    [dispatch],
  );

  let content;

  switch (view) {
    case VIEWS.GAME:
      content = <Game />;
      break;

    case VIEWS.PATTERN_WIZARD:
      content = (
        <PatternWizard
          onCancel={handlePatternWizardCancel}
          onSubmit={handlePatternWizardSubmit}
        />
      );
      break;

    default:
      throw new Error(genErrUnknownView(view));
  }

  return (
    <>
      <Box width={columns} height={rows} overflow="hidden">
        {content}
      </Box>
    </>
  );
}
