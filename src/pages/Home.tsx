import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to Your Data-Intensive React App</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Built with React + TypeScript + TanStack Query + GraphQL + React Router
      </p>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Tech Stack:</h2>
        <ul style={{ textAlign: 'left', maxWidth: '500px', margin: '0 auto' }}>
          <li>⚛️ React 18 with TypeScript</li>
          <li>⚡ Vite for blazing fast development</li>
          <li>🔄 TanStack Query (React Query) for data fetching</li>
          <li>🌐 GraphQL with graphql-request</li>
          <li>🧭 React Router for navigation</li>
        </ul>
      </div>

      <Link to="/characters">
        <button style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          cursor: 'pointer',
          borderRadius: '4px',
          border: 'none',
          background: '#646cff',
          color: 'white'
        }}>
          View Characters Demo
        </button>
      </Link>
    </div>
  );
}
