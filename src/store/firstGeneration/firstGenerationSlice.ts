import type { WorldSnapshot } from "../../next/types.ts";
import type { SliceState, WorldSnapshotPrepared } from "./types.ts";
import type { GridMode } from "@cell-auto/game-of-life-engine";

import { GRID_MODES } from "@cell-auto/game-of-life-engine";
import { createSelector, createSlice } from "@reduxjs/toolkit";

import { checkGridSizeEqual, checkLiveCellsEqual } from "../../next/helpers.ts";
import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  worldSnapshot: null,
  gridMode: GRID_MODES.TOROIDAL,
};

export const generalSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: (create) => ({
    dispatchWorldSnapshot: create.preparedReducer(
      (snapshot: WorldSnapshot) => {
        const prepared: WorldSnapshotPrepared = {
          payload: {
            liveCells: [...snapshot.liveCells],
            gridSize: snapshot.gridSize,
          },
        };
        return prepared;
      },
      (state, action) => {
        if (state.worldSnapshot === null) {
          state.worldSnapshot = action.payload;
        } else {
          const gridSizeEqual = checkGridSizeEqual(
            state.worldSnapshot.gridSize,
            action.payload.gridSize,
          );

          const liveCellsEqual = checkLiveCellsEqual(
            state.worldSnapshot.liveCells,
            action.payload.liveCells,
          );

          if (gridSizeEqual && liveCellsEqual) return;

          state.worldSnapshot = action.payload;
        }
      },
    ),
    dispatchGridMode: create.reducer<GridMode>((state, action) => {
      state.gridMode = action.payload;
    }),
  }),
  selectors: {
    selectWorldSnapshot: (state) => state.worldSnapshot,
    selectGridMode: (state) => state.gridMode,
  },
});

export const { dispatchWorldSnapshot, dispatchGridMode } = generalSlice.actions;
export const { selectGridMode } = generalSlice.selectors;
const { selectWorldSnapshot } = generalSlice.selectors;

export const selectWorldSnapshotSet = createSelector(
  [selectWorldSnapshot],
  (worldSnapshot) => {
    if (worldSnapshot === null) return null;

    return {
      liveCells: new Set(worldSnapshot.liveCells),
      gridSize: worldSnapshot.gridSize,
    };
  },
);
