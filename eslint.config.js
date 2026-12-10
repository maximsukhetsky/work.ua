import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

const PAGE_IMPORTS = [
  "@components/Vacancies/*",
  "@components/VacancyDetails/*",
  "@components/NotFound/*",
];
const SHARED_PART_MESSAGE =
  "Pages don't import each other: move the shared part to UI/VacancyCommon.";

// Every file gets this one: another folder is imported through an alias (@components, @test, ...)
const PARENT_IMPORT = {
  group: ["../*"],
  message: "Import from another folder through an alias, e.g. @components/... or @test/...",
};

// no-restricted-imports with the parent-folder pattern plus the given ones
const restrictImports = (...patterns) => ["error", { patterns: [PARENT_IMPORT, ...patterns] }];

export default defineConfig([
  globalIgnores(["dist", "coverage"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      eslintReact.configs["recommended-type-checked"],
      eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"],
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Allows one-line handlers like onClick={() => onSelect(value)}; without it the autofix
      // wraps them in braces and Prettier spreads them over three lines
      "@typescript-eslint/no-confusing-void-expression": ["error", { ignoreArrowShorthand: true }],
      // Allows || for string | null: an empty string should fall through too, as with null
      "@typescript-eslint/prefer-nullish-coalescing": [
        "error",
        { ignorePrimitives: { string: true } },
      ],
      // Allows numbers in template literals (`favorites/${id}`): ids are integers, and prices are
      // formatted with Intl.NumberFormat; objects, null and undefined are still reported
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
    },
  },
  {
    // RTK Query types a query without an argument as void (build.query<Result, void>),
    // so the hook is called without one; the rule reports any void in a call's type arguments
    files: ["src/api/**/*.ts"],
    rules: {
      "@typescript-eslint/no-invalid-void-type": "off",
    },
  },
  // Imports: no ../ paths anywhere; pages don't import each other, UI doesn't import pages, and
  // base UI components don't import the vacancy ones. A part needed by both pages goes to
  // UI/VacancyCommon. The rule's options of a later block replace, not extend, earlier ones,
  // so every block is built with restrictImports and keeps the ../ pattern
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: { "no-restricted-imports": restrictImports() },
  },
  {
    files: ["src/components/Vacancies/**"],
    rules: {
      "no-restricted-imports": restrictImports({
        group: ["@components/VacancyDetails/*"],
        message: SHARED_PART_MESSAGE,
      }),
    },
  },
  {
    files: ["src/components/VacancyDetails/**"],
    rules: {
      "no-restricted-imports": restrictImports({
        group: ["@components/Vacancies/*"],
        message: SHARED_PART_MESSAGE,
      }),
    },
  },
  {
    files: ["src/components/UI/VacancyCommon/**"],
    rules: {
      "no-restricted-imports": restrictImports({
        group: PAGE_IMPORTS,
        message: "UI components don't import pages.",
      }),
    },
  },
  {
    files: ["src/components/UI/**"],
    ignores: ["src/components/UI/VacancyCommon/**"],
    rules: {
      "no-restricted-imports": restrictImports(
        { group: PAGE_IMPORTS, message: "UI components don't import pages." },
        {
          group: ["@components/UI/VacancyCommon/*"],
          message: "Base UI components know nothing about vacancies.",
        },
      ),
    },
  },
  {
    files: ["**/*.{js,ts,tsx}"],
    plugins: { "simple-import-sort": simpleImportSort },
    rules: {
      "simple-import-sort/imports": [
        "error",
        {
          // One block, no blank lines: side effects → react → packages → relative → styles last
          // (global stylesheets, then style modules)
          groups: [
            [
              "^\\u0000(?!.*\\.s?css$)",
              "^react(-dom)?(/.*)?\\u0000?$",
              "^@?\\w",
              "^",
              "^\\.",
              "^\\u0000.+\\.s?css$",
              "^.+\\.module\\.s?css$",
            ],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
    },
  },
  {
    files: ["*.config.{js,ts}"],
    extends: [js.configs.recommended, tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
  },
  prettier,
]);
