/* eslint-disable */
import type { NonInteractiveArgs } from "./types.ts";

import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { MIN_GRID_SIZE } from "@cell-auto/game-of-life-engine";
import * as v from "valibot";

import { genErrPatternNotFound } from "../../../messages.ts";
import { MIN_GENERATIONS, PATTERN_KEYS } from "../../../next/constants.ts";
import { CLI_ARGS } from "../../constants.ts";
import { LONG_ARG_PREFIX } from "../constants.ts";
import { ArgSchema } from "./args.ts";

/** Asserts that `fn` throws a `ValiError` whose message includes `msgIncludes`. */
const assertThrowsValiError = (fn: () => unknown, msgIncludes: string) => {
  assert.throws(fn, (err) => {
    assert.ok(err instanceof v.ValiError, "expected a ValiError");
    assert.ok(
      err.message.includes(msgIncludes),
      `expected message to include ${JSON.stringify(msgIncludes)}, got ${JSON.stringify(err.message)}`,
    );
    return true;
  });
};

describe("argSchema", () => {
  describe(`${LONG_ARG_PREFIX}${CLI_ARGS.INTERACTIVE} is "true"`, () => {
    describe(`${LONG_ARG_PREFIX}${CLI_ARGS.PATTERN}`, () => {
      it(`accepts an explicit ${LONG_ARG_PREFIX}${CLI_ARGS.PATTERN}`, () => {
        const result = v.parse(ArgSchema, {
          [CLI_ARGS.INTERACTIVE]: "true",
          [CLI_ARGS.PATTERN]: PATTERN_KEYS.PULSAR,
        });
        assert.strictEqual(result[CLI_ARGS.PATTERN].key, PATTERN_KEYS.PULSAR);
      });

      it(`rejects an unknown ${CLI_ARGS.PATTERN}`, () => {
        assertThrowsValiError(
          () =>
            v.parse(ArgSchema, {
              [CLI_ARGS.INTERACTIVE]: "true",
              [CLI_ARGS.PATTERN]: "no-such",
            }),
          genErrPatternNotFound("no-such"),
        );
      });
    });

    it(`rejects ${CLI_ARGS.GRID_WIDTH}`, () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.INTERACTIVE]: "true",
            [CLI_ARGS.GRID_WIDTH]: MIN_GRID_SIZE + 1,
          }),
        `Invalid key: Expected never but received "${CLI_ARGS.GRID_WIDTH}"`,
      );
    });

    it(`rejects ${CLI_ARGS.GRID_HEIGHT}`, () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.INTERACTIVE]: "true",
            [CLI_ARGS.GRID_HEIGHT]: MIN_GRID_SIZE + 1,
          }),
        `Invalid key: Expected never but received "${CLI_ARGS.GRID_HEIGHT}"`,
      );
    });

    it(`rejects ${CLI_ARGS.GENERATIONS}`, () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.INTERACTIVE]: "true",
            [CLI_ARGS.GENERATIONS]: MIN_GENERATIONS + 1,
          }),
        `Invalid key: Expected never but received "${CLI_ARGS.GENERATIONS}"`,
      );
    });
  });

  describe(`${LONG_ARG_PREFIX}${CLI_ARGS.INTERACTIVE} is "false"`, () => {
    describe("grid size", () => {
      it(`accepts the minimum values`, () => {
        const result = v.parse(ArgSchema, {
          [CLI_ARGS.INTERACTIVE]: "false",
          [CLI_ARGS.GRID_WIDTH]: `${MIN_GRID_SIZE}`,
          [CLI_ARGS.GRID_HEIGHT]: `${MIN_GRID_SIZE}`,
        }) as NonInteractiveArgs;
        assert.strictEqual(result[CLI_ARGS.GRID_WIDTH], MIN_GRID_SIZE);
        assert.strictEqual(result[CLI_ARGS.GRID_HEIGHT], MIN_GRID_SIZE);
      });

      it(`accepts valid values`, () => {
        const result = v.parse(ArgSchema, {
          [CLI_ARGS.INTERACTIVE]: "false",
          [CLI_ARGS.GRID_WIDTH]: "10",
          [CLI_ARGS.GRID_HEIGHT]: "20",
        });
        assert.partialDeepStrictEqual(result, {
          [CLI_ARGS.INTERACTIVE]: false,
          [CLI_ARGS.GRID_WIDTH]: 10,
          [CLI_ARGS.GRID_HEIGHT]: 20,
          [CLI_ARGS.GENERATIONS]: MIN_GENERATIONS,
        });
        assert.strictEqual(result[CLI_ARGS.PATTERN].key, PATTERN_KEYS.PULSAR);
      });

      it("trims surrounding whitespace before coercing to a number", () => {
        const result = v.parse(ArgSchema, {
          [CLI_ARGS.INTERACTIVE]: "false",
          [CLI_ARGS.GRID_WIDTH]: ` ${MIN_GRID_SIZE} `,
          [CLI_ARGS.GRID_HEIGHT]: ` ${MIN_GRID_SIZE} `,
        }) as NonInteractiveArgs;
        assert.strictEqual(result[CLI_ARGS.GRID_WIDTH], MIN_GRID_SIZE);
        assert.strictEqual(result[CLI_ARGS.GRID_HEIGHT], MIN_GRID_SIZE);
      });

      describe(`${LONG_ARG_PREFIX}${CLI_ARGS.GRID_WIDTH}`, () => {
        it(`rejects missing`, () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_HEIGHT]: "10",
              }),
            `Invalid key: Expected "${CLI_ARGS.GRID_WIDTH}" but received undefined`,
          );
        });

        it("rejects below the minimum", () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_WIDTH]: `${MIN_GRID_SIZE - 1}`,
                [CLI_ARGS.GRID_HEIGHT]: "10",
              }),
            `Invalid value: Expected >=${MIN_GRID_SIZE} but received ${
              MIN_GRID_SIZE - 1
            }`,
          );
        });

        it("rejects non-integer", () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_WIDTH]: "10.5",
                [CLI_ARGS.GRID_HEIGHT]: "10",
              }),
            "Invalid integer: Received 10.5",
          );
        });
      });

      describe(`${LONG_ARG_PREFIX}${CLI_ARGS.GRID_HEIGHT}`, () => {
        it("rejects a missing", () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_WIDTH]: "10",
              }),
            `Invalid key: Expected "${CLI_ARGS.GRID_HEIGHT}" but received undefined`,
          );
        });
        it("rejects below the minimum", () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_WIDTH]: "10",
                [CLI_ARGS.GRID_HEIGHT]: `${MIN_GRID_SIZE - 1}`,
              }),
            `Invalid value: Expected >=${MIN_GRID_SIZE} but received ${
              MIN_GRID_SIZE - 1
            }`,
          );
        });

        it("rejects a non-numeric", () => {
          assertThrowsValiError(
            () =>
              v.parse(ArgSchema, {
                [CLI_ARGS.INTERACTIVE]: "false",
                [CLI_ARGS.GRID_WIDTH]: "10",
                [CLI_ARGS.GRID_HEIGHT]: "abc",
              }),
            "Invalid number: Received NaN",
          );
        });
      });
    });

    describe(`${LONG_ARG_PREFIX}${CLI_ARGS.PATTERN}`, () => {
      it(`accepts an explicit ${LONG_ARG_PREFIX}${CLI_ARGS.PATTERN}`, () => {
        const result = v.parse(ArgSchema, {
          [CLI_ARGS.INTERACTIVE]: "false",
          [CLI_ARGS.GRID_WIDTH]: "10",
          [CLI_ARGS.GRID_HEIGHT]: "10",
          [CLI_ARGS.PATTERN]: PATTERN_KEYS.PULSAR,
        });
        assert.strictEqual(result[CLI_ARGS.PATTERN].key, PATTERN_KEYS.PULSAR);
      });

      it(`rejects an unknown ${CLI_ARGS.PATTERN}`, () => {
        assertThrowsValiError(
          () =>
            v.parse(ArgSchema, {
              [CLI_ARGS.INTERACTIVE]: "false",
              [CLI_ARGS.GRID_WIDTH]: "10",
              [CLI_ARGS.GRID_HEIGHT]: "10",
              [CLI_ARGS.PATTERN]: "no-such",
            }),
          genErrPatternNotFound("no-such"),
        );
      });
    });
  });

  describe(`${LONG_ARG_PREFIX}${CLI_ARGS.INTERACTIVE} discriminator`, () => {
    it(`rejects a missing ${CLI_ARGS.INTERACTIVE} key`, () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.PATTERN]: PATTERN_KEYS.PULSAR,
          }),
        `Invalid type: Expected ("true" | "false") but received undefined`,
      );
    });

    it(`rejects an unknown ${CLI_ARGS.INTERACTIVE} value`, () => {
      assertThrowsValiError(
        () => v.parse(ArgSchema, { [CLI_ARGS.INTERACTIVE]: "buz" }),
        `Invalid type: Expected ("true" | "false") but received "buz"`,
      );
    });
  });

  describe("unknown keys", () => {
    it("rejects keys not defined on the interactive variant", () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.INTERACTIVE]: "true",
            extra: "nope",
          }),
        'Invalid key: Expected never but received "extra"',
      );
    });

    it("rejects keys not defined on the non-interactive variant", () => {
      assertThrowsValiError(
        () =>
          v.parse(ArgSchema, {
            [CLI_ARGS.INTERACTIVE]: "false",
            [CLI_ARGS.GRID_WIDTH]: "10",
            [CLI_ARGS.GRID_HEIGHT]: "10",
            extra: "nope",
          }),
        'Invalid key: Expected never but received "extra"',
      );
    });
  });
});
