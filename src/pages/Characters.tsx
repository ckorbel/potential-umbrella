import { useState } from 'react';
import { useCharacters } from '../hooks/useCharacters';

export function Characters() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error, isFetching } = useCharacters(page);

  if (isLoading) {
    return <div>Loading characters...</div>;
  }

  if (error) {
    return <div>Error loading characters: {error.message}</div>;
  }

  const characters = data?.characters.results || [];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Characters from Rick and Morty API</h1>
      <p style={{ color: '#666' }}>
        This is a demo using TanStack Query + GraphQL + TypeScript
      </p>

      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{ marginRight: '0.5rem' }}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          style={{ marginLeft: '0.5rem' }}
        >
          Next
        </button>
        {isFetching && <span style={{ marginLeft: '1rem', color: '#666' }}>Updating...</span>}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1rem'
      }}>
        {characters.map((character) => (
          <div
            key={character.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '1rem',
              textAlign: 'center'
            }}
          >
            <img
              src={character.image}
              alt={character.name}
              style={{ width: '100%', borderRadius: '4px' }}
            />
            <h3>{character.name}</h3>
            <p>{character.species}</p>
            <p style={{
              color: character.status === 'Alive' ? 'green' : 'red'
            }}>
              {character.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
