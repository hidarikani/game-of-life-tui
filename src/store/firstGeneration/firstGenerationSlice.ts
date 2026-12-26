import type { WorldSnapshot } from "../../next/types.ts";
import type { SliceState } from "./types.ts";
import type { GridMode } from "@cell-auto/game-of-life-engine";
import type { PayloadAction } from "@reduxjs/toolkit";

import { GRID_MODES } from "@cell-auto/game-of-life-engine";
import { createSlice } from "@reduxjs/toolkit";

import { areSnapshotsEqual } from "../../next/helpers.ts";
import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  worldSnapshot: null,
  gridMode: GRID_MODES.TOROIDAL,
};

export const generalSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    dispatchWorldSnapshot: (
      state,
      { payload }: PayloadAction<WorldSnapshot>,
    ) => {
      if (areSnapshotsEqual(state.worldSnapshot, payload)) {
        return;
      }

      state.worldSnapshot = {
        liveCells: [...payload.liveCells],
        gridSize: { ...payload.gridSize },
      };
    },
    dispatchGridMode: (state, { payload }: PayloadAction<GridMode>) => {
      state.gridMode = payload;
    },
  },
  selectors: {
    selectWorldSnapshot: (state) => state.worldSnapshot,
    selectGridMode: (state) => state.gridMode,
  },
});

export const { dispatchWorldSnapshot, dispatchGridMode } = generalSlice.actions;
export const { selectWorldSnapshot, selectGridMode } = generalSlice.selectors;
