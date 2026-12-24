import type { PointNext, WorldSnapshot } from "../../next/types.ts";
import type { SliceState } from "./types.ts";
import type { PayloadAction } from "@reduxjs/toolkit";

import { createSlice } from "@reduxjs/toolkit";

import { ORIGIN } from "../../next/constants.ts";
import { checkPointsEqual, compareWorldSnaps } from "../../next/helpers.ts";
import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  worldSnapshot: { in: null, out: null },
  worldRender: null,
  offset: ORIGIN,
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
    dispatchRender: (state, { payload }: PayloadAction<string>) => {
      state.worldRender = payload;
    },
    dispatchOffset: (state, { payload }: PayloadAction<PointNext>) => {
      if (checkPointsEqual(state.offset, payload)) {
        return;
      }

      state.offset = payload;
    },
  },

  selectors: {
    selectOutSnap: (state) => state.worldSnapshot.out,
    selectRender: (state) => state.worldRender,
    selectOffset: (state) => state.offset,
  },
});

export const { dispatchOutSnap, dispatchRender, dispatchOffset } =
  patternWizardSlice.actions;
export const { selectOutSnap, selectRender, selectOffset } =
  patternWizardSlice.selectors;
