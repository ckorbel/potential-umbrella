# CLAUDE.md

## Project Overview

A data-intensive React app using TypeScript, TanStack Query v5, GraphQL (via `graphql-request`), and React Router v7. Built with Vite.

---

## Commands

```bash
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # Type-check + production build
npm run lint       # Run ESLint
npm run preview    # Preview production build locally
```

---

## Project Structure

```
src/
├── lib/
│   └── graphql-client.ts       # GraphQL client singleton — update endpoint here
├── hooks/
│   └── useCharacters.ts        # Shared data-fetching hooks
├── components/                 # Shared, reusable components (used by 2+ pages)
│   ├── Navbar.tsx
│   └── Navbar.css
├── pages/
│   ├── Home.tsx
│   ├── Characters.tsx
│   └── Models/
│       ├── Models.tsx          # Page-level component only — state, layout, data wiring
│       ├── Models.css          # Styles scoped to this page
│       ├── ModelCard.tsx       # Component used only on this page
│       ├── FilterSection.tsx   # Component used only on this page
│       ├── icons.tsx           # Icons used only on this page
│       ├── utils.ts            # Helpers/constants used only on this page
│       └── mockData.ts         # Types and mock data for this page
├── vite-env.d.ts               # Vite env var type declarations
├── App.tsx                     # Route definitions
└── main.tsx                    # App entry point, QueryClient provider
```

### File placement rules

- **`src/components/`** — a component goes here only if it is used by more than one page. If it's only ever used by one page, keep it in that page's folder.
- **`src/pages/<Page>/`** — everything specific to a single route lives here: sub-components, local hooks, page-scoped utilities, types, and mock/static data. The page folder should have its own sub-files rather than one large component file.
- **`src/pages/<Page>/<Page>.tsx`** — the page component itself contains only top-level state, derived data (filtering/sorting), and layout. It imports sub-components; it does not define them inline.
- **`src/hooks/`** — data-fetching hooks (`useQuery`/`useMutation` wrappers) that are shared across pages or are tied to a specific resource (e.g. `useModels.ts`). Hooks used only within a single page can live in that page's folder instead.
- **`src/lib/`** — third-party client configuration and other singleton setup.

---

## Architecture

### GraphQL Client
- Single `GraphQLClient` instance lives in `src/lib/graphql-client.ts`
- All hooks import `graphqlClient` from there — never create a second client
- Update `GRAPHQL_ENDPOINT` and auth headers in that file only

### Data Fetching Pattern
All server state lives in custom hooks inside `src/hooks/`. Each hook:
1. Defines its GQL document with `gql` from `graphql-request`
2. Defines TypeScript interfaces for the response shape
3. Calls `useQuery` or `useMutation` from `@tanstack/react-query`

```ts
// src/hooks/useItems.ts
import { useQuery } from '@tanstack/react-query';
import { gql } from 'graphql-request';
import { graphqlClient } from '../lib/graphql-client';

interface Item { id: string; name: string; }
interface ItemsResponse { items: Item[]; }

const GET_ITEMS = gql`
  query GetItems {
    items { id name }
  }
`;

export const useItems = () =>
  useQuery<ItemsResponse>({
    queryKey: ['items'],
    queryFn: () => graphqlClient.request(GET_ITEMS),
  });
```

### Mutations
Use `useMutation` + `queryClient.invalidateQueries` to keep cache consistent:

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useCreateItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateItemInput) =>
      graphqlClient.request(CREATE_ITEM, { input }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
};
```

### Query Keys
Keep query keys co-located with their hook. Follow the pattern:
- `['resource']` — full list
- `['resource', id]` — single item
- `['resource', filters]` — filtered list (pass the filter object)

### Routing
Routes are defined in `App.tsx`. Add new routes there and create the corresponding page folder under `src/pages/`.

---

## Prettier

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

---

## Code Style

- **TypeScript**: Strict mode is on. Always type response shapes; avoid `any`.
- **Interfaces over types** for object shapes; use `type` for unions/aliases.
- **Named exports** for all components and hooks — no default exports except in `App.tsx` and `main.tsx`.
- **`gql` tag**: Always use the `gql` template tag from `graphql-request` for query documents — never raw strings.
- **No inline queries**: GQL documents are module-level `const`s, not defined inside the hook function.
- **CSS**: Co-located `.css` files per component (e.g., `Navbar.css` next to `Navbar.tsx`). No CSS-in-JS.
- **File naming**: PascalCase for component files (`Navbar.tsx`), camelCase for hooks and lib files (`useCharacters.ts`, `graphql-client.ts`).

---

## Rules

- **Do not** create a second `GraphQLClient` instance — always import from `src/lib/graphql-client.ts`.
- **Do not** fetch data directly in page/component files. All data fetching goes through a custom hook in `src/hooks/`.
- **Do not** use `useEffect` + `fetch`/`axios` for server state. Use TanStack Query exclusively.
- **Do not** store server state in `useState` or `useReducer` — let react-query own it.
- All environment-specific config (API endpoint, auth tokens) belongs in `.env` files and accessed via `import.meta.env`. Never hardcode secrets.
- Prefer `queryClient.invalidateQueries` over manual cache writes unless optimistic updates are explicitly needed.

---

## Environment Variables

Vite exposes env vars prefixed with `VITE_` via `import.meta.env`. Store them in `.env` files at the project root — never commit secrets.

**Files**

| File | Purpose |
|---|---|
| `.env` | Shared defaults (safe to commit if no secrets) |
| `.env.local` | Local overrides — gitignored |
| `.env.production` | Production values — gitignored |

**Variable**

```bash
# .env
VITE_GRAPHQL_ENDPOINT=https://your-api.com/graphql
```

**Usage in `src/lib/graphql-client.ts`**

```ts
export const GRAPHQL_ENDPOINT = import.meta.env.VITE_GRAPHQL_ENDPOINT;

if (!GRAPHQL_ENDPOINT) {
  throw new Error('VITE_GRAPHQL_ENDPOINT is not set');
}

export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT);
```

**TypeScript** — declare the variable in `src/vite-env.d.ts` to get type safety:

```ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GRAPHQL_ENDPOINT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

Add `.env.local` and `.env.production` to `.gitignore` if not already present.

---

## Key Dependencies

| Package | Version | Purpose |
|---|---|---|
| `@tanstack/react-query` | v5 | Server state management |
| `graphql-request` | v7 | Minimal GraphQL client |
| `graphql` | v16 | GQL parsing (peer dep) |
| `react-router-dom` | v7 | Client-side routing |
| `typescript` | ~5.9 | Type safety |
| `vite` | v7 | Dev server + bundler |

### TanStack Query v5 Notes
- `useQuery` options use `queryKey` + `queryFn` (no `cacheTime` — it's now `gcTime`).
- `useMutation` callbacks: `onSuccess`, `onError`, `onSettled` are all available.
- DevTools are mounted in `main.tsx` and visible in the bottom-left corner in dev.
