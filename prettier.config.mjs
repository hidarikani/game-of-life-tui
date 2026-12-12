// @ts-check
/**
 * Prettier 3 + @ianvs/prettier-plugin-sort-imports.
 * Core formatting options are left at Prettier defaults on purpose.
 *
 * @type {import("prettier").Config}
 */
const config = {
  plugins: ["@ianvs/prettier-plugin-sort-imports"],

  // Groups separated by "" get a blank line between them.
  importOrder: [
    "<TYPES>", // every `import type ...`, in one block at the top
    "",
    "<BUILTIN_MODULES>", // node:fs, node:path, ...
    "",
    "^react$",
    "^react/(.*)$",
    "^react-dom(/.*)?$",
    "",
    "<THIRD_PARTY_MODULES>",
    "",
    "^@/(.*)$", // project alias (Vite resolve.alias / tsconfig paths), adjust or remove
    "",
    "^[.]", // relative imports
  ],
  importOrderParserPlugins: ["typescript", "jsx"],
  // >= 4.5 lets the plugin merge `import type { A }` + `import { b }` into
  // `import { type A, b }`, matching ESLint's consistent-type-imports setting.
  importOrderTypeScriptVersion: "6.0.0",
};

export default config;
