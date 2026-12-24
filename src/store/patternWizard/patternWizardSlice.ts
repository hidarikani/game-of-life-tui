import type { WorldSnapshot } from "../../next/types.ts";
import type { SliceState } from "./types.ts";
import type { PayloadAction } from "@reduxjs/toolkit";

import { createSlice } from "@reduxjs/toolkit";

import { compareWorldSnaps } from "../../next/helpers.ts";
import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  worldSnapshot: { in: null, out: null },
};

export const patternWizardSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    dispatchOutSnap: (state, { payload }: PayloadAction<WorldSnapshot>) => {
      if (compareWorldSnaps(state.worldSnapshot.out, payload)) {
        return;
      }
      state.worldSnapshot.out = {
        liveCells: [...payload.liveCells],
        gridSize: { ...payload.gridSize },
      };
    },
  },

  selectors: {
    selectOutSnap: (state) => state.worldSnapshot.out,
  },
});

export const { dispatchOutSnap } = patternWizardSlice.actions;
export const { selectOutSnap } = patternWizardSlice.selectors;
