// @ts-check
/**
 * ESLint v10 flat config: TypeScript (type-aware) + React 19 + React Compiler rules + Vite HMR.
 * Formatting is left to Prettier (eslint-config-prettier is applied last).
 *
 * Why .mjs: always ESM regardless of package.json "type", and needs no jiti on Node
 * (a .ts config would on Node; Deno loads either natively).
 */
import eslintReact from "@eslint-react/eslint-plugin";
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
// import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

const TS_FILES = ["**/*.{ts,tsx}"];


export default defineConfig([
  globalIgnores([".agents/", ".vscode/", "node_modules/"]),

  // Core JS rules for every linted file (including this config).
  js.configs.recommended,

  // TypeScript, type-aware.
  {
    name: "app/typescript",
    files: TS_FILES,
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      // Stricter alternative once the baseline is clean:
      // tseslint.configs.strictTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Pairs with "verbatimModuleSyntax" in tsconfig and with the Prettier
      // import-sort plugin merging type + value imports from the same module.
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { fixStyle: "inline-type-imports" },
      ],
      // Allow `onClick={async () => ...}` in JSX.
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
    },
  },

  // React 19: hooks + React Compiler diagnostics (official plugin) and
  // general React/JSX correctness (@eslint-react, ESLint 10 native).
  {
    name: "app/react",
    files: TS_FILES,
    extends: [
      // v7: rules-of-hooks, exhaustive-deps and all React Compiler rules.
      reactHooks.configs.flat.recommended,
      // Type-aware React rules; reuses the projectService set above.
      eslintReact.configs["recommended-type-checked"],
    ],
  },

  // Vite Fast Refresh: files must only export components for HMR to work.
  // {
  //   name: "app/vite-hmr",
  //   files: TS_FILES,
  //   extends: [reactRefresh.configs.vite()],
  // },

  // Redux Toolkit (optional): enforce the typed hooks from your store module.
  {
    name: "app/redux",
    files: TS_FILES,
    rules: {
      "no-restricted-imports": ["error", {
        paths: [{
          name: "react-redux",
          importNames: ["useSelector", "useDispatch", "useStore"],
          message: "Use useAppSelector / useAppDispatch / useAppStore from the store module.",
        }],
      }],
    },
  },

  // Must stay last: turns off every rule that conflicts with Prettier.
  prettier,
]);
