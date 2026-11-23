# Fintech revenue dashboard

This React and TypeScript web app tracks daily sales revenue, filters transactions, converts amounts between USD and BRL, and switches between English and Brazilian Portuguese.

## Routes

The application exposes four routes and a fallback page.

- `/` (**Overview**): Displays four KPI cards (**Gross Volume**, **Paid**, **Processing**, and **Approval Rate**), a daily revenue chart, and a payment method breakdown across **Credit Card**, **Digital Wallet**, **ACH Transfer**, and **Wire Transfer**. You can filter the view with custom start and end dates or four monthly preset buttons.
- `/sales` (**Sales**): Searches and filters transactions by text, status, and payment method. The page sorts and paginates results, syncs all controls to URL query parameters through `useSearchParams`, and exports the filtered list to CSV. Click any transaction row to open its receipt.
- `/sales/:id` (**Transaction Details**): Displays customer details, a copyable transaction ID, a three-step settlement timeline, payment method metadata, installment math, and a **Print Receipt** button.
- `/settings` (**Settings**): Switches between dark and light themes, English and Brazilian Portuguese, and USD and BRL display currencies. Preferences persist in `localStorage`.
- `*` (**Page Not Found**): Renders a 404 view with a link back to `/`.

## Design decisions

These choices keep the dashboard reliable offline and fast on slow networks.

- **Self-hosted dataset with relative dates.** `public/api/transactions.json` stores 240 transactions with `daysAgo` offsets instead of fixed calendar dates. `src/utils/transactionAdapter.ts` validates each record at runtime and resolves its date against today so the default 30-day window always has data.
- **Custom fetch hook.** `src/hooks/useFetch.tsx` cancels stale requests with `AbortController`, caches responses in memory with a TTL, supports an `enabled` flag, and resets previous errors when `refetch` runs.
- **Live exchange rates with fallback.** `src/context/PreferencesContext.tsx` reads the daily USD to BRL rate from the [Frankfurter v2 API](https://frankfurter.dev/). If the request fails or you turn live rates off in **Settings**, the app falls back to a default rate so currency conversion still works.
- **Selective code splitting.** `src/App.tsx` lazy-loads `Summary`, `Sales`, `Sale`, and `NotFound` with `React.lazy`, and `src/pages/Summary.tsx` lazy-loads `SalesGraph` behind a skeleton. KPI cards render before Recharts downloads. `Settings` stays in the main bundle (about 1 kB gzipped) so switching to it has no loading delay.
- **CSS Modules and design tokens.** `src/styles/tokens.css` defines dark and light color variables. Component styles live in `*.module.css` files with `:focus-visible` outlines, `tabular-nums` alignment, and `prefers-reduced-motion` support.

## Run the app locally

You need Node.js 22 or newer and pnpm 12.

1. Install the dependencies:

	```bash
	pnpm install
	```

2. Start the development server:

	```bash
	pnpm dev
	```

3. Open the local URL that Vite prints in your terminal.

## Run verification checks

Run these commands from the repository root to verify code style, types, tests, and the production bundle.

- Lint the codebase: `pnpm lint`
- Check TypeScript types: `pnpm typecheck`
- Run the Vitest suite (6 files, 17 tests): `pnpm test`
- Build the production bundle: `pnpm build`
- Preview the production bundle locally: `pnpm preview`

## Project layout

The repository separates static data, domain logic, state contexts, and UI components.

```text
.github/workflows/ci.yml   GitHub Actions workflow (lint, typecheck, test, build)
public/api/
  transactions.json        240-record transaction dataset
src/
  assets/                  Logo and inline SVG icon components
  components/              Navigation, header, chart, date controls, shared UI
  context/                 DataContext and PreferencesContext
  hooks/                   useFetch hook and hook tests
  i18n/                    Typed English and Brazilian Portuguese translations
  pages/                   Route views and integration tests
  styles/                  Theme tokens and global reset
  test/                    Vitest setup and localStorage fallback
  types/                   Transaction and currency TypeScript types
  utils/                   Date helpers, adapter, formatters, CSV export, unit tests
```

## Stack

The project uses these main packages.

- React 18, TypeScript 5, React Router 7, and Recharts
- CSS Modules and CSS custom properties
- Vite 6, ESLint 9, and pnpm 12
- Vitest 5, React Testing Library, jsdom, and GitHub Actions
