import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '../lib/graphql-client';
import { gql } from 'graphql-request';

// TypeScript types for our data
interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  image: string;
}

interface CharactersResponse {
  characters: {
    results: Character[];
  };
}

// GraphQL query
const GET_CHARACTERS = gql`
  query GetCharacters($page: Int!) {
    characters(page: $page) {
      results {
        id
        name
        status
        species
        image
      }
    }
  }
`;

export const useCharacters = (page: number = 1) => {
  return useQuery<CharactersResponse>({
    queryKey: ['characters', page],
    queryFn: async () => graphqlClient.request(GET_CHARACTERS, { page }),
  });
};
