# Data-Intensive React App

A modern React application built with TypeScript, TanStack Query (React Query), GraphQL, and React Router.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **TanStack Query** - Powerful data fetching and caching
- **GraphQL** - Query language for APIs
- **graphql-request** - Minimal GraphQL client
- **React Router** - Client-side routing

## Project Structure

```
src/
├── lib/
│   └── graphql-client.ts       # GraphQL client configuration
├── hooks/
│   └── useCharacters.ts        # Example TanStack Query hook with GraphQL
├── pages/
│   ├── Home.tsx                # Home page
│   └── Characters.tsx          # Example data-fetching page
├── App.tsx                     # Main app with routing
└── main.tsx                    # App entry point with providers
```

## Getting Started

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Using Your Own GraphQL API

1. **Update the GraphQL endpoint** in `src/lib/graphql-client.ts`:

```typescript
export const GRAPHQL_ENDPOINT = 'https://your-api.com/graphql';
```

2. **Add authentication** if needed in the same file:

```typescript
export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    'Authorization': `Bearer ${yourToken}`,
  },
});
```

3. **Create your own hooks** following the pattern in `src/hooks/useCharacters.ts`:

```typescript
import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '../lib/graphql-client';
import { gql } from 'graphql-request';

const YOUR_QUERY = gql`
  query YourQuery($input: YourInput!) {
    yourData(input: $input) {
      field1
      field2
    }
  }
`;

export const useYourData = (input: YourInput) => {
  return useQuery({
    queryKey: ['yourData', input],
    queryFn: async () => graphqlClient.request(YOUR_QUERY, { input }),
  });
};
```

## TanStack Query Features

- **Automatic caching** - Data is cached automatically
- **Background refetching** - Keeps data fresh
- **Optimistic updates** - Update UI before server responds
- **Query invalidation** - Manually refresh specific queries
- **DevTools** - Inspect queries in development (bottom-left corner)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

## Next Steps

1. Replace the Rick and Morty API with your GraphQL endpoint
2. Create TypeScript interfaces for your data models
3. Build custom hooks for your queries and mutations
4. Add mutations using `useMutation` from TanStack Query
5. Add error boundaries for better error handling
6. Configure environment variables for different API endpoints

## Example: Adding a Mutation

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';

const CREATE_ITEM = gql`
  mutation CreateItem($input: CreateItemInput!) {
    createItem(input: $input) {
      id
      name
    }
  }
`;

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateItemInput) =>
      graphqlClient.request(CREATE_ITEM, { input }),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
};
```

## Resources

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [React Router Docs](https://reactrouter.com)
- [GraphQL Request](https://github.com/jasonkuhrt/graphql-request)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
