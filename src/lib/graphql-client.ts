import { GraphQLClient } from 'graphql-request';

// Example using Rick and Morty GraphQL API - replace with your actual GraphQL endpoint
export const GRAPHQL_ENDPOINT = 'https://rickandmortyapi.com/graphql';

export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    // Add your authentication headers here if needed
    // 'Authorization': `Bearer ${token}`,
  },
});
