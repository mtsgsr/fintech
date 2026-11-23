# Fintech — Revenue Analytics Dashboard

A clean, responsive fintech analytics dashboard built with **React**, **TypeScript**, **Vite**, **Recharts**, and **CSS Modules**. Designed to showcase modern frontend fundamentals: resilient data fetching, multi-currency conversion with live FX rates, URL-synced filtering, accessible design tokens, automated testing, and CI.

---

## Features

- **Overview (`/`)**
  - Four key revenue KPIs (**Gross Volume**, **Paid**, **Processing**, and **Approval Rate**) computed in a single memoized pass with transaction counts.
  - Interactive **Daily Revenue Trend** chart with compact currency axes, custom themed tooltips, and empty-state handling.
  - **Payment Method Breakdown** across Credit Card, Digital Wallet, ACH Transfer, and Wire Transfer with accessible progress bars.
  - Quick monthly presets (overflow-safe across month-end dates) and custom date range inputs.
- **Sales (`/sales`)**
  - **URL-synced state** (`useSearchParams`) for search, status filter, payment method filter, sorting, and pagination — refreshing or sharing a URL preserves the exact view.
  - One-click **CSV Export** of the currently filtered dataset in the active display currency.
- **Transaction Receipt (`/sales/:id`)**
  - Receipt-style detail view with copy-to-clipboard Transaction ID, customer email, plan, payment method, and installment breakdown.
- **Settings (`/settings`)**
  - **Dark & Light Theme** powered by CSS custom properties and persisted in `localStorage`.
  - **EN / PT-BR Language Switcher** with typed translations and localized `Intl.DateTimeFormat` dates/months.
  - **USD / BRL Currency Switcher** backed by live ECB reference rates from the [Frankfurter API](https://www.frankfurter.app/) with automatic offline fallback.

---

## Architecture & Technical Highlights

```
public/api/transactions.json  ──▶  useFetch (AbortController + TTL Cache + Retry)
                                        │
                                        ▼
                            transactionAdapter (Validation + Relative Date Anchoring)
                                        │
                                        ▼
                                   DataContext  ──▶  Overview / Sales / Receipt

api.frankfurter.dev/v2/rate/USD/BRL ──▶ useFetch (5m Cache + Fallback)
                                        │
                                        ▼
                               PreferencesContext (Theme + Currency + localStorage)
```

- **Self-Hosted Fresh Dataset:** Transactions are served from `/api/transactions.json` using relative `daysAgo` offsets resolved by [`transactionAdapter.ts`](src/utils/transactionAdapter.ts), so the dashboard always displays recent activity without relying on fragile third-party mock servers.
- **Custom `useFetch` Hook:** Demonstrates React async fundamentals — `AbortController` race-condition prevention, stale-error clearing on retry, in-memory TTL caching, and conditional fetching (`enabled`).
- **Zero-Framework Design System:** Built with semantic CSS custom properties ([`tokens.css`](src/styles/tokens.css)) and component-scoped CSS Modules with `:focus-visible` keyboard rings, `tabular-nums` alignment, and `prefers-reduced-motion` support.
- **Strict TypeScript & Automated Testing:** Enforces `strict`, `noUnusedLocals`, and `noUnusedParameters`, backed by Vitest + React Testing Library unit, hook, and page integration tests.

---

## Tech Stack

- **UI:** React 18, TypeScript 5, React Router 6, Recharts
- **Styling:** CSS Modules + CSS Custom Properties (Dark & Light themes)
- **Tooling:** Vite, ESLint, pnpm
- **Testing & CI:** Vitest, React Testing Library, jsdom, GitHub Actions

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start local dev server
pnpm dev

# Run quality checks
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

---

## Project Structure

```text
├── .github/workflows/ci.yml   # Lint, typecheck, test, and build CI
├── public/api/
│   └── transactions.json      # Self-hosted 240-record fintech dataset
└── src/
    ├── components/            # Layout, charts, date controls, reusable primitives
    ├── context/               # DataContext & PreferencesContext (theme + FX)
    ├── hooks/                 # Upgraded useFetch hook + hook tests
    ├── pages/                 # Summary, Sales, Sale, Settings, NotFound + integration tests
    ├── styles/                # Design tokens & global reset
    ├── test/                  # Vitest setup
    ├── types/                 # Domain & raw DTO TypeScript types
    └── utils/                 # Date helpers, adapter, formatting, CSV export + unit tests
```
