import { configureStore } from "@reduxjs/toolkit";

import { generalSlice } from "./firstGeneration/firstGenerationSlice.ts";
import { patternWizardSlice } from "./patternWizard/patternWizardSlice.ts";

export const store = configureStore({
  reducer: {
    [generalSlice.reducerPath]: generalSlice.reducer,
    [patternWizardSlice.reducerPath]: patternWizardSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
