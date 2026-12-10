import { createContext, use } from "react";

import { PatternLib, type IPatternLib } from "@cell-auto/game-of-life-engine";

import { genMsgContextMissing, UNKNOWN } from "../messages.ts";
import { CONTEXT_NAME } from "./messages.ts";
import type { PatternProviderProps } from "./types.ts";

let patternLib: null | IPatternLib = null;

export function makePatternLib(): IPatternLib {
  return (patternLib ??= PatternLib.fromBuiltInData());
}

const PatternContext = createContext<IPatternLib | null>(null);
PatternContext.displayName = CONTEXT_NAME;

export function PatternProvider({ children }: PatternProviderProps) {
  const patternLib = makePatternLib();

  return <PatternContext value={patternLib}>{children}</PatternContext>;
}

export function usePatternLib(): IPatternLib {
  const patternLib = use(PatternContext);
  if (patternLib === null) {
    throw new Error(
      genMsgContextMissing(
        "usePatterns",
        PatternContext.displayName ?? UNKNOWN,
      ),
    );
  }

  return patternLib;
}
