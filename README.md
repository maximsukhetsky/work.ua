# Work.ua: vacancy search

A take-home test assignment: a job-vacancy search app built from a Figma design (desktop and mobile). It has a vacancy list with search, filters and pagination, a vacancy detail page, and saving vacancies to favorites through the API.

## Tech stack

React 19, TypeScript 6, Vite 8, Redux Toolkit + RTK Query, React Router 8, SCSS + CSS Modules.

## Getting started

Requires Node 26 (`.nvmrc`) and pnpm 12.

```bash
nvm use
pnpm install
pnpm dev
```

The app opens at http://localhost:3000.

## Scripts

| Command        | What it does                                                        |
| -------------- | ------------------------------------------------------------------- |
| `pnpm dev`     | Dev server with HMR                                                 |
| `pnpm build`   | Type check and production build into `dist/`                        |
| `pnpm preview` | Serve the production build locally                                  |
| `pnpm check`   | Type check, ESLint, stylelint, Prettier check and tests (read-only) |
| `pnpm test`    | Run tests once with Vitest                                          |
| `pnpm fix`     | Autofix with ESLint and stylelint, then format with Prettier        |
