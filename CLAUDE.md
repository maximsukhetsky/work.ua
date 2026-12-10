## Project

Job-vacancy search app (take-home test assignment, Ukrainian UI). React + TypeScript SPA on Vite, with Redux Toolkit + RTK Query, built from a Figma design for desktop and mobile. Features: a vacancy list with search, filters and pagination, a vacancy detail page, and saving vacancies to favorites through the API.

Deliverables: a public repo and a deployment (Vercel). The repo's README explains how to run the project and what was deliberately left out, and why.

## Tech Stack

- **Core:** React 19, TypeScript 6 (strict), Vite 8
- **State and data:** Redux Toolkit + RTK Query
- **Routing:** React Router v8 (library mode, `react-router` package)
- **Styling:** SCSS + CSS Modules (`*.module.scss`), classnames
- **Code quality:** ESLint 10 (typescript-eslint type-checked, @eslint-react, jsx-a11y, simple-import-sort; `eslint-config-prettier` last), Prettier, stylelint
- **Git hooks:** husky + lint-staged, commitlint (Conventional Commits)

## Commands

- Node 26 (`.nvmrc`, `engines: ^26`); run `nvm use` first.
- **pnpm only** (`packageManager: pnpm@12.26.0`); don't use npm/yarn/bun. pnpm 12 rejects packages published less than a day ago (`minimumReleaseAge`); keep this policy on.
- The `prepare` script enables the husky git hooks on `pnpm install`; don't remove it.

```bash
pnpm dev          # Vite dev server at http://localhost:3000
pnpm build        # type check (tsc -b) + production build into dist/ (Vercel runs this)
pnpm preview      # serve the production build from dist/
pnpm check        # typecheck + ESLint + stylelint + Prettier check + tests (read-only, used in CI)
pnpm fix          # eslint --fix + stylelint --fix + prettier --write
pnpm typecheck    # tsc -b, no build
pnpm lint         # ESLint for TS/TSX/JS (does not check CSS/SCSS)
pnpm lint:css     # stylelint for src/**/*.{css,scss}
pnpm format       # Prettier --write
pnpm format:check # Prettier --check
pnpm test         # Vitest, single run
pnpm test:watch   # Vitest in watch mode
```

## Architecture

```
src/
  main.tsx            # entry point: init() mounts the app inside Provider + BrowserRouter,
                      # imports styles/index.scss
  App.tsx             # root component: Layout + Routes (paths from ROUTES)
  api/                # RTK Query endpoints only (injectEndpoints per domain)
  store/              # Redux store: makeStore() factory and store
  components/         # components in PascalCase group folders, one PascalCase folder each
    UI/               # reusable components: base ones at the root (UI/Button/Button.tsx + Button.module.scss),
                      # vacancy parts shared by several pages in UI/VacancyCommon/ (VacancyCommon/VacancyBadges/)
    Vacancies/        # feature groups: the page sits directly in its folder (Vacancies/Vacancies.tsx),
    VacancyDetails/   # its parts later get their own folders next to it (Vacancies/VacancyCard/);
    NotFound/         # routes in App.tsx render the pages
  hooks/              # shared hooks (useClickOutside)
  utils/              # shared pure helpers, grouped by entity (@utils/vacancies), generic ones in @utils/common
  models/             # all types: entities, API params and responses (@models/vacancy, @models/city)
  constants/
    common.ts         # constants shared across modules, incl. ROUTES (route paths)
    icons.tsx         # SVG icons as JSX element constants
  styles/
    index.scss        # the only global stylesheet entry
    tokens/           # SCSS variables (no CSS output)
    mixins/           # SCSS mixins and functions (no CSS output)
    base/             # global CSS partials, each in its cascade layer (reset, globals)
  test/               # test setup, renderWithProviders, MSW server (default API), fixtures (makeVacancy)
```

Import direction (enforced by `no-restricted-imports` in `eslint.config.js`): `Vacancies/` and `VacancyDetails/` never import each other; a part needed by both pages moves to `UI/VacancyCommon/`. `UI/` never imports pages, and base `UI/` components never import `UI/VacancyCommon/`.

Routing: React Router in declarative mode (`BrowserRouter`, `Routes`, `Route` from `react-router`). `vercel.json` rewrites every path to `index.html`, so deep links like `/vacancies/1` work on the deployment.

## API Contract

`API_BASE_URL` is a personal URL with an embedded access token; saved favorites are tied to it. Read it from env locally and in the deployment; never hardcode or commit it. No auth headers are needed, CORS is open, responses are UTF-8 JSON.

```ts
type Vacancy = {
  id: number;
  title: string;
  company: { name: string; logo: string | null };
  city: City | null;
  salary: { from?: number; to?: number } | null; // UAH per month; either bound may be missing
  remote: boolean;
  tags: string[];
  description: string; // plain text, paragraphs separated by \n
  publishedAt: string; // ISO 8601
  isHot: boolean;
  isClosed: boolean;
  isFavorite: boolean; // saved by the current token
};
type City = { id: number; name: string };
```

| Endpoint                | Notes                                                                                                                                                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /vacancies`        | Newest first, 10 per page. Optional query params: `q` (matches title and company name), `city` (city id), `salaryFrom` (int ≥ 0, excludes vacancies with no salary), `remote=1`, `page` (≥ 1, default 1). Returns `{ items, total, page, pages }`. |
| `GET /vacancies/:id`    | A single `Vacancy`.                                                                                                                                                                                                                                |
| `GET /cities`           | `City[]` for the city filter.                                                                                                                                                                                                                      |
| `POST /favorites/:id`   | Save. Idempotent, returns `204`.                                                                                                                                                                                                                   |
| `DELETE /favorites/:id` | Unsave. Idempotent, returns `204`.                                                                                                                                                                                                                 |

There is no "list favorites" endpoint: favorite state only arrives through `isFavorite` on vacancy objects.

Edge cases the UI has to handle: `logo`, `city` and `salary` can each be null; salary can be open-ended on either side; `isHot` and `isClosed` need visual treatment.

## Before Making Changes

1. Inspect the relevant files and understand the existing implementation.
2. Check related components, styles, types and data sources.
3. Re-read a file right before editing it: it may have been changed by the user.
4. If the task is ambiguous, ask before implementing.

## Library Documentation (Context7)

- Before writing code or config that uses a library API new to the codebase, or answering a question about a library, look up current docs with the Context7 MCP: `resolve-library-id`, then `query-docs`, one concept per query.
- Pass the library version from `package.json`: training data may describe older APIs (e.g. `react-router-dom` imports, ESLint legacy `.eslintrc` config).
- Don't call it for code that only reuses APIs already in the project, for general concepts, or for the project's own `pnpm` scripts.
- If Context7 has no match or fails, say which API was not verified.

## Development Guidelines

### General

- UI text is in Ukrainian. Code, comments and commit messages are in English.
- Make the smallest change that solves the task: no extra dependencies, abstractions, optimizations or code the task doesn't need.
- Don't change unrelated files or existing behavior unless the task requires it.
- Follow the existing project structure and conventions before introducing new patterns.
- Do not use deprecated APIs (check `@deprecated` in type definitions, e.g. `FormEvent`).

### Formatting and Imports

- Prettier owns formatting (`.prettierrc.json`: semicolons, double quotes, `printWidth: 100`); don't hand-format against it.
- Import order is enforced by ESLint (`simple-import-sort`), not Prettier; run `pnpm fix` or save in the editor. Imports form one block without blank lines: other side-effect imports → `react` / `react-dom` → other packages → relative imports → styles always last: global stylesheets (`./styles/index.scss`), then `*.module.scss`.
- Import from another folder only through an alias (`@api`, `@components/*`, `@constants/*`, `@hooks/*`, `@models/*`, `@store`, `@test/*`, `@utils/*`); `../` paths are banned by `no-restricted-imports`. `./` is fine for files in the same folder or below.
- Import types with `import type`, e.g. `import type { ReactNode } from "react"`, not `React.ReactNode`. TypeScript enforces this through `verbatimModuleSyntax`.

### React

- Keep components small and focused on a single responsibility. Prefer reusable components over duplicated UI logic.
- Keep business logic separate from presentation.
- Use named exports only, no `export default`.
- Don't use `useEffect` unnecessarily. Use it only for a subscription or to sync with an external system.
- Don't add wrapper elements that have no purpose (no semantics, styling or behavior). To attach a `key`, put it on the component or on a `Fragment`. Semantic elements such as `<li>` in a list are fine without a `className`.

### Event Handler Naming

- Use `on<Event>` for event handler props passed into a component: `onClick`, `onChange`, `onFavoriteToggle`.
- Use `handle<Event>` for internal handler functions: `handleClick`, `handleFavoriteToggle`.
- When a component has several handlers of the same kind, name the target: `handleSearchChange`, `handleCityChange`, not `handleChange`.

### State and Data

- Server data lives only in the RTK Query cache. Never copy API responses into slices.
- Favorite toggles update every cached copy of the vacancy (list and detail) with `updateQueryData`, with a rollback on error.
- Search, filters and the current page live in the URL (search params), not in Redux.
- Every request has loading, error and empty states. Handle `null` `logo`, `city` and `salary`.
- Read the API base URL only from `import.meta.env.API_BASE_URL` (exposed through `define` in `vite.config.ts`, since it has no `VITE_` prefix). Never hardcode or commit it.

### Constants

- Constants shared across modules or components live in `src/constants/common.ts`. Constants used by one module stay in that module.
- Name primitive constants in `UPPER_SNAKE_CASE` (`PAGE_SIZE`, `SEARCH_DEBOUNCE_MS`); declare objects and arrays `as const`.
- When a literal is duplicated in more than one module, move it to `common.ts` and import it instead of hardcoding it again.
- Design tokens (colors, spacing, breakpoints) live in SCSS, not in `common.ts`. The API base URL comes only from env.

### Icons

- SVG icons live in `src/constants/icons.tsx` as JSX element constants, not components: `export const arrowSVG = (<svg>...</svg>);`.
- Name icon constants in camelCase with an `SVG` suffix (`arrowSVG`, `closeSVG`), since they are elements, not components.
- Every icon `<svg>` has `aria-hidden="true"`: icons are decorative, and the parent provides the accessible name (visible text or `aria-label`).
- Render them as `{arrowSVG}`. Keep `viewBox` and set `width="100%" height="100%"`, so the size is controlled from outside: every usage sets `width`/`height` on the icon in its module (e.g. 24px in one place, 32px in another).
- When adding an icon from Figma: drop `xmlns`, empty `clip-path`/`<defs>` wrappers and hardcoded `id`s; rename attributes to camelCase (`fill-rule` → `fillRule`, `stroke-width` → `strokeWidth`); replace hardcoded `fill`/`stroke` colors with `currentColor`.
- Color single-color icons through `color` on the parent. Use `& path { fill: ... }` from the parent's module only for multi-color icons or special states (e.g. the filled heart).

### Styling (SCSS Modules)

- No inline styles and no magic values. Use SCSS variables or tokens from the design.
- Component styles live next to the component as `Component.module.scss`. Import them as `styles` and apply them through `const cn = classNames.bind(styles)` → `cn("card-title")`. Class names are kebab-case (enforced by stylelint; don't add a camelCase `selector-class-pattern`).
- Shared partials are grouped by role inside `src/styles/`:
  - `tokens/`: variables only, no CSS output (`tokens/_variables.scss`).
  - `mixins/`: mixins and functions only, no CSS output (`mixins/_breakpoints.scss`, `mixins/_typography.scss`).
  - `base/`: partials that output global CSS (`base/_fonts.scss`, `base/_reset.scss`, `base/_globals.scss`). `index.scss` only declares the layer order and `@use`s them; it has no rules of its own.
- `tokens/` and `mixins/` can be `@use`d from any module. `base/` is used only from `index.scss`; never from a module, or its CSS is duplicated in every chunk.
- Global styles live in cascade layers, declared in `index.scss` as `@layer reset, globals;`: the reset in `base/_reset.scss` is wrapped in `@layer reset`, the other global rules (`body`, `:focus-visible`, etc.) in `base/_globals.scss` in `@layer globals`. SCSS modules stay unlayered, so they override all global styles regardless of import order or specificity. Use only these two layers; never put module styles in a layer.
- `src/styles/index.scss` is the only global entry point, imported once in `src/main.tsx`, after all other imports.
- Use `@use` with fixed namespaces, never `@import`: `@use "styles/tokens/variables" as v;`, `@use "styles/mixins/breakpoints" as bp;`, `@use "styles/mixins/typography" as t;`. Paths resolve from `src/` (Vite `loadPaths`). Import each partial by its own path (no `_index.scss` barrels).
- Create shared partials only when first needed.

### Responsive Design

- Write styles mobile-first with `min-width` breakpoints only: `@use "styles/mixins/breakpoints" as bp;`.
- Base styles target mobile (0–767px).
- Figma has two frames: mobile (375px) and desktop (1280px). 375 is the design width, not a breakpoint: mobile must work from 320px. There is no tablet design: build tablet from the mobile layout using the extra space, and switch to the desktop layout only at `desktop`. Check 768px and 1279px explicitly.
- Use `@include bp.from(tablet) { ... }` for ≥ 768px.
- Use `@include bp.from(desktop) { ... }` for ≥ 1280px.
- Never hardcode breakpoint widths in `@media`.
- Wrap hover effects in `@include bp.hover { ... }` (`(hover: hover) and (pointer: fine)`), so they apply only on devices with a cursor. Base styles must show the final, usable state for touch devices; put any hover-only "collapsed" state inside the mixin too.
- Wrap `transition` and `animation` in `@include bp.motion { ... }` (`prefers-reduced-motion: no-preference`), so motion is off for users who reduce it in the OS. Don't use `!important`.

### Accessibility

- Use semantic HTML first: interactive elements are `<button>` or `<a>`, never a clickable `<div>`. Don't add ARIA when native HTML already provides the semantics.
- Icon-only buttons always get an `aria-label` (they have no visible name).
- Before adding any other ARIA attribute, ask and explain why it is needed in that specific case.

## Testing

- Stack: Vitest (jsdom), React Testing Library, user-event, MSW for the network.
- Tests live next to the code: `formatSalary.test.ts`, `VacancyCard.test.tsx`.
- Test behavior, not implementation: query by role and text (`getByRole`, `getByText`), interact with `userEvent`, and never assert on class names, internal state or hook calls.
- Mock the network with MSW handlers: the default API lives in `src/test/server.ts`, a test overrides a response with `server.use(...)`. Tests run against a fixed fake `API_BASE_URL` (set for the `test` mode in `vite.config.ts`). Never mock RTK Query hooks or `fetch` directly.
- Render components with `renderWithProviders` (store + router) from `src/test/`.
- No snapshot tests.
- Must cover:
  - pure helpers: salary formatting (from / to / range / null) and parsing between the URL and filters;
  - favorites: the optimistic update in both the list and detail caches, and the rollback on an API error;
  - list: a filter change resets `page` to 1; loading, error and empty states;
  - edge cases: `null` logo / city / salary, `isHot`, `isClosed`.
- `pnpm test` is part of `pnpm check`.

## Git

- Do not create commits unless explicitly requested.
- Use Conventional Commits with a meaningful message. Allowed types: `feat`, `fix`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore` (enforced by commitlint).
- Name branches with the same type prefix: `feat/vacancy-list`, `fix/favorite-rollback`.
- Never push directly to `main`, except the initial commit. All other work goes through feature branches and PRs.
- Keep commits focused and avoid unrelated changes.
- Never rewrite pushed history: no `rebase`, `amend` or force-push on pushed commits.
- Never bypass git hooks (`--no-verify`).
- Do not reset, revert, or discard user changes unless explicitly requested.
- Do not add automated signatures to commit messages, including `Generated with Claude Code` or `Co-Authored-By`.
- After a PR is merged: switch to `main`, run `git pull` and delete the local branch (`git branch -d <branch>`).

## Verification

After making changes, run:

```bash
pnpm check
```
