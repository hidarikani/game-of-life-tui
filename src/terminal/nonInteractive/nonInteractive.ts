import { GRID_MODES, type GridSize } from "@cell-auto/game-of-life-engine";

import { makeEngine, makeGeneration } from "../../context/engine/engine.tsx";
import { makePatternLib } from "../../context/pattern/pattern.tsx";
import { genErrPatternNotFound } from "../../messages.ts";
import { ORIGIN } from "../../next/constants.ts";
import { CLI_ARGS } from "../constants.ts";
import type { NonInteractiveArgs } from "../entry/schema/types.ts";
import { SEPARATOR_WIDTH } from "./constants.ts";

export function write(s: string) {
  process.stdout.write(s);
}

function genSeparatorLine(len: number = SEPARATOR_WIDTH.MAX): string {
  let acc = "";

  for (let i = 0; i < len; i++) {
    acc += "=";
  }

  return acc;
}

function writeHeading(msg: string) {
  const separatorLen = SEPARATOR_WIDTH.MAX - msg.length - 1;
  const separator = genSeparatorLine(separatorLen);
  write(`\n${msg} ${separator}\n\n`);
}

export function enterNonInteractiveMode(args: NonInteractiveArgs) {
  const gridSize: GridSize = {
    w: args[CLI_ARGS.GRID_WIDTH],
    h: args[CLI_ARGS.GRID_HEIGHT],
  };

  writeHeading("InitialSeed");
  const patternLib = makePatternLib();
  const patternKey = args[CLI_ARGS.PATTERN].key;
  const pattern = patternLib.getPatternByKey(patternKey);
  if (pattern === null) {
    throw new Error(genErrPatternNotFound(patternKey));
  }
  const generationIndex = 0;
  const patternProps = {
    patternOffset: ORIGIN,
    patternGeneration: pattern.generations[generationIndex],
  };

  const firstGeneration = makeGeneration({
    gridSize,
    gridMode: GRID_MODES.FINITE,
    patternProps,
  });

  const engine = makeEngine(firstGeneration);
  write(engine.toString());

  if (args.generations > 1) {
    for (let i = 1; i < args.generations; i++) {
      writeHeading(`Generation ${i}`);
      engine.evolveGrid();
      write(engine.toString());
    }
  }
}
