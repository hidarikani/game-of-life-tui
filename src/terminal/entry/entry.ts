import { parseArgs } from "node:util";

import * as v from "valibot";

import { CLI_ARGS } from "../constants.ts";
import { enterInteractiveMode } from "../interactive/internactive.ts";
import { enterNonInteractiveMode } from "../nonInteractive/nonInteractive.ts";
import { LONG_ARG_PREFIX } from "./constants.ts";
import { INVALID_ARGUMENTS } from "./messages.ts";
import { ArgSchema } from "./schema/args.ts";
import type { ValidArgs } from "./schema/types.ts";

export function handleArguments(): ValidArgs {
  /*
   * All args are declared as strings so valibot handles conversion (with more
   * control), and defaults are omitted because valibot handles those too.
   * strict: false keeps unknown args in `values` so valibot's strictObject
   * reports them, instead of parseArgs throwing its own error.
   */
  const { values } = parseArgs({
    args: process.argv.slice(2),
    strict: false,
    allowPositionals: true,
    options: {
      [CLI_ARGS.INTERACTIVE]: { type: "string" },
      [CLI_ARGS.PATTERN]: { type: "string" },
      [CLI_ARGS.GRID_WIDTH]: { type: "string" },
      [CLI_ARGS.GRID_HEIGHT]: { type: "string" },
      [CLI_ARGS.GENERATIONS]: { type: "string" },
    },
  });

  return v.parse(ArgSchema, { ...values });
}

export async function main() {
  let args: ValidArgs;

  try {
    args = handleArguments();
  } catch (e) {
    if (v.isValiError(e)) {
      console.error(INVALID_ARGUMENTS);
      e.issues.forEach((issue) => {
        if (issue.path === null) {
          console.error(issue.message);
        } else {
          console.error(
            `${LONG_ARG_PREFIX}${v.getDotPath(issue)}: ${issue.message}`,
          );
        }
      });
      process.exit(1);
    }
    throw e;
  }

  if (args.interactive) {
    await enterInteractiveMode();
  } else {
    enterNonInteractiveMode(args);
  }
}
