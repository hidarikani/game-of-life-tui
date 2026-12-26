import type { PointNext, WorldSnapshot } from "../../next/types.ts";
import type { SliceState } from "./types.ts";
import type { PayloadAction } from "@reduxjs/toolkit";

import { createSlice } from "@reduxjs/toolkit";

import { ORIGIN } from "../../next/constants.ts";
import { areSnapshotsEqual, checkPointsEqual } from "../../next/helpers.ts";
import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  worldSnapshot: { in: null, out: null },
  worldRender: null,
  offset: ORIGIN,
  issues: [],
};

const areArrEqual = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((value, i) => value === b[i]);

export const patternWizardSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    dispatchInSnap: (state, { payload }: PayloadAction<WorldSnapshot>) => {
      if (areSnapshotsEqual(state.worldSnapshot.in, payload)) {
        return;
      }
      state.worldSnapshot.in = {
        liveCells: [...payload.liveCells],
        gridSize: { ...payload.gridSize },
      };
    },
    dispatchOutSnap: (state, { payload }: PayloadAction<WorldSnapshot>) => {
      if (areSnapshotsEqual(state.worldSnapshot.out, payload)) {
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
    dispatchIssues: (state, { payload }: PayloadAction<readonly string[]>) => {
      if (areArrEqual(state.issues, payload)) {
        return;
      }
      state.issues = [...payload];
    },
  },

  selectors: {
    selectInSnap: (state) => state.worldSnapshot.in,
    selectOutSnap: (state) => state.worldSnapshot.out,
    selectRender: (state) => state.worldRender,
    selectOffset: (state) => state.offset,
    selectIssues: (state) => state.issues,
  },
});

export const {
  dispatchInSnap,
  dispatchOutSnap,
  dispatchRender,
  dispatchOffset,
  dispatchIssues,
} = patternWizardSlice.actions;
export const {
  selectInSnap,
  selectOutSnap,
  selectRender,
  selectOffset,
  selectIssues,
} = patternWizardSlice.selectors;
