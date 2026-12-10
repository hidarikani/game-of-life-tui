/* This file defines the typed `useAppDispatch` and `useAppSelector` hooks,
 * so it is the only place allowed to import the untyped `useDispatch` and `useSelector` directly.
 */
// eslint-disable-next-line no-restricted-imports
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "./store.ts";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
