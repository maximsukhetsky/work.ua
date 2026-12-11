# Work.ua: vacancy search

A take-home test assignment: a job-vacancy search app for desktop and mobile. It has a vacancy list with search, filters and pagination, a vacancy detail page, and saving vacancies to favorites through the API.

**Production:** https://workua-eosin.vercel.app/

## Features

- Search by title or company name, filters by city, minimum salary and remote work.
- Pagination, 10 vacancies per page.
- Search, filters and the current page live in the URL, so a link opens the same list, and «До списку вакансій» on the detail page returns to it.
- Vacancy detail page; an unknown id shows the not found page.
- Saving to favorites from the list and the detail page, with an optimistic update.
- Loading, error and empty states for every request; vacancies without a logo, city or salary; hot and closed vacancies.
- An error boundary around the pages: a render error shows a message with a reload button instead of a blank screen, and going to another page resets it.

## Tech stack

React 19, TypeScript 6, Vite 8, Redux Toolkit + RTK Query, React Router 8, SCSS + CSS Modules. Tests: Vitest, React Testing Library, user-event, MSW.

## Getting started

Requires Node 26 (`.nvmrc`) and pnpm 12.

```bash
nvm use
pnpm install
cp .env.example .env.local
```

Set `API_BASE_URL` in `.env.local`. The URL has a personal access token in it, so it stays out of the repo. Then run:

```bash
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

## Architecture

### Project structure

```
src/
├── main.tsx                     # entry: Provider (store) + BrowserRouter + App, global styles
├── App.tsx                      # Layout + ErrorBoundary + routes: / → Vacancies, /vacancies/:id → VacancyDetails, * → NotFound
├── api/                         # RTK Query only
│   ├── index.ts                 # baseApi: fetchBaseQuery with API_BASE_URL, "Vacancies" tag
│   ├── vacancies.ts             # getVacancies, getVacancy, toggleFavorite (optimistic update + rollback)
│   └── cities.ts                # getCities, cached once per session as ready Select options
├── store/index.ts               # makeStore() and the app store
├── components/
│   ├── Vacancies/               # list page
│   │   ├── Vacancies.tsx        # page: loaders, heading, form, list, pagination
│   │   ├── useVacanciesPage.ts  # URL ⇄ request: reads params, sets page and filters
│   │   ├── searchParams.ts      # mappers: URL ⇄ form data, URL → API params
│   │   ├── Heading/             # title with the vacancy count
│   │   ├── SearchBarForm/       # search, city, salary from, remote; applies on «Знайти»
│   │   │   └── SearchInput/
│   │   └── VacanciesList/       # list with loading, error and empty states
│   │       └── VacancyCard/     # card with a favorite button
│   │           └── VacancyMeta/
│   ├── VacancyDetails/          # detail page
│   │   ├── VacancyDetails.tsx   # page: id from the URL, not found, loading and error states
│   │   ├── VacancyHeader/       # logo, title, company, badges, favorite button
│   │   ├── VacancySummary/      # city, remote, salary, publish date
│   │   └── VacancyDescription/
│   ├── NotFound/                # 404 page
│   └── UI/                      # reusable components, no business logic
│       ├── Button/
│       ├── Input/
│       ├── Select/
│       │   └── Dropdown/
│       ├── Checkbox/
│       ├── Badge/
│       ├── Tag/
│       ├── CompanyLogo/
│       ├── FavoriteButton/
│       ├── BackLink/
│       ├── Pagination/
│       │   ├── Control/
│       │   └── getPageRange.ts
│       ├── Loader/
│       ├── PageLoader/
│       ├── Message/
│       ├── ErrorBoundary/       # render errors: message + reload, reset on a path change
│       ├── Transition/
│       ├── Layout/
│       └── VacancyCommon/       # vacancy parts shared by both pages
│           ├── VacancyBadges/   # hot / closed
│           └── VacancyTags/
├── hooks/useClickOutside.ts
├── utils/
│   ├── vacancies.ts             # formatSalary, formatLocation
│   └── common.ts                # parseInteger
├── models/                      # types: vacancy, city, search form, shared (SelectOption)
├── constants/
│   ├── common.ts                # ROUTES, ALL_CITIES_OPTION
│   └── icons.tsx                # SVG icons as JSX constants
├── styles/
│   ├── index.scss               # the only global entry: layer order + base partials
│   ├── tokens/                  # SCSS variables
│   ├── mixins/                  # breakpoints, typography
│   └── base/                    # fonts, reset (@layer reset), globals (@layer globals)
└── test/                        # Vitest setup, renderWithProviders, MSW server, fixtures
```

### Data flow

```mermaid
flowchart LR
  URL["URL<br/>?q=&city=&salaryFrom=&remote=1&page="]
  Form[SearchBarForm]
  Hook[useVacanciesPage]
  Cache[("RTK Query cache")]
  API[(API)]
  List[VacanciesList + Pagination]
  Details[VacancyDetails]
  Fav[FavoriteButton]

  Form -- "«Знайти»: new filters, page dropped" --> URL
  List -- "page change" --> URL
  URL -- "searchParams mappers" --> Hook
  Hook -- "getVacancies(params)" --> Cache
  Cache <--> API
  Cache --> List
  Details -- "getVacancy(id)" --> Cache
  Fav -- "toggleFavorite" --> Cache
```

- **Server data** lives only in the RTK Query cache; nothing from the API is copied into slices.
- **Search, filters and the page** live in the URL, not in Redux. `searchParams.ts` converts between the URL, the form and the API params. Filters apply on «Знайти», and a new search drops `page`, so the list opens on page 1. A page past the last one redirects to the last page.
- **Back to the list:** the card passes the list's search string in the link state, and «До списку вакансій» restores it.
- **Detail page:** an invalid id is not requested and a 404 from the API both show the not found page.

### Favorites

The API has no list of favorites, so the state comes only from `isFavorite` on vacancy objects.

```mermaid
sequenceDiagram
  participant UI as FavoriteButton
  participant Cache as RTK Query cache
  participant API

  UI->>Cache: toggleFavorite({ id, isFavorite })
  Cache->>Cache: patch every cached list and the detail page
  Cache->>API: POST / DELETE /favorites/:id
  alt 204
    API-->>Cache: keep the patches
  else error
    API-->>Cache: undo the patches, refetch the lists
  end
```

### Import rules

```mermaid
flowchart TD
  Vacancies[components/Vacancies] --> Common[UI/VacancyCommon]
  Details[components/VacancyDetails] --> Common
  Vacancies --> UI[UI base components]
  Details --> UI
  Common --> UI
  Vacancies -. "no imports" .- Details
```

Enforced by ESLint (`no-restricted-imports`): the two pages never import each other, `UI/` never imports pages, and base `UI/` components never import `UI/VacancyCommon/`. Other folders are imported only through aliases (`@api`, `@components/*`, `@utils/*`, …), never with `../`.

### Styles

SCSS Modules next to each component, mobile-first, with breakpoints at 768px (tablet) and 1280px (desktop). Global styles sit in the `reset` and `globals` cascade layers, so unlayered component modules always override them.

## Tests

`pnpm test` runs them; the network is mocked with MSW. Covered:

- salary formatting and the mapping between the URL and the filters;
- list loading, error and empty states, and the page reset on a filter change;
- the optimistic favorite update in the list and detail caches, and the rollback on an API error;
- vacancies without a logo, city or salary, hot and closed vacancies;
- the error boundary fallback on a render error, and the reload on retry.

## Code quality

ESLint (type-checked), stylelint and Prettier; husky + lint-staged run them before each commit, and commitlint checks Conventional Commits. GitHub Actions runs `pnpm check` on every pull request.

## Lighthouse

Measured on the production deployment, the vacancy list, on December 11, 2026 (Lighthouse 13.7).

|                | Mobile | Desktop |
| -------------- | :----: | :-----: |
| Performance    |  100   |   100   |
| Accessibility  |  100   |   100   |
| Best Practices |  100   |   100   |
| SEO            |  100   |   100   |
| LCP            | 0.9 s  |  0.2 s  |
| CLS            |   0    |  0.011  |

<p>
  <img src="docs/lighthouse/mobile.webp" alt="Lighthouse, mobile: 100 in all four categories" width="49%" />
  <img src="docs/lighthouse/desktop.webp" alt="Lighthouse, desktop: 100 in all four categories" width="49%" />
</p>

What helps the scores:

- Inter is self-hosted as variable `woff2` split by `unicode-range`, with `font-display: swap`: a page downloads only the Cyrillic and Latin subsets it uses.
- Hashed files in `/assets/` are served with `Cache-Control: immutable` (`vercel.json`), so repeat visits load them from the cache.
- A meta description and a valid `robots.txt` for SEO.

## Deliberately left out

- **Keyboard support in the city select is minimal.** An option is chosen with a click or Enter, and the list closes on a click outside. There is no arrow-key navigation and no closing on Escape: the full listbox pattern is a separate piece of work, and the city list is short.
- **Some states are missing from the design** (for example, the checked checkbox). These were styled at my own discretion.
- **There is no separate tablet layout.** The design has only mobile and desktop frames, so from 768px the mobile layout uses the extra space, and the desktop layout starts at 1280px.
- **Pagination has no ellipsis and uses buttons, not links.** It always shows 4 pages, as in the design; the page is kept in the URL.
- **Requests are not cancelled on fast page switching.** RTK Query shows the data of the latest request anyway, and the previous list stays dimmed under the loader.
- **The document title and meta description do not change on the detail page, and there is no sitemap.** Per-page SEO was not in the requirements, and the vacancies come from the API, so a sitemap would have to be generated on the server. `robots.txt` allows crawling the whole site.
- **Render errors are not sent anywhere.** There is no error reporting service, so the error boundary only shows a fallback; React itself logs caught errors to the console.
