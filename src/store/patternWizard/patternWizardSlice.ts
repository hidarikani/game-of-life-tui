import type { SliceState } from "./types.ts";

import { createSlice } from "@reduxjs/toolkit";

import { SLICE_NAME } from "./messages.ts";

const initialState: SliceState = {
  helloWorld: "hello world",
};

export const patternWizardSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: (create) => ({
    dispatchHelloWorld: create.reducer<string>((state, action) => {
      state.helloWorld = action.payload;
    }),
  }),
  selectors: {
    selectHelloWorld: (state) => state.helloWorld,
  },
});

export const { dispatchHelloWorld } = patternWizardSlice.actions;
export const { selectHelloWorld } = patternWizardSlice.selectors;
