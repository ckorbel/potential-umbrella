export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const GRAPHQL_ENDPOINT = 'http://localhost:8080/query';

async function gqlRequest<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
  return json.data as T;
}

const LOGIN_MUTATION = `
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user { id name email }
    }
  }
`;

const SIGNUP_MUTATION = `
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      token
      user { id name email }
    }
  }
`;

export async function loginRequest(email: string, password: string): Promise<AuthResponse> {
  const data = await gqlRequest<{ login: AuthResponse }>(LOGIN_MUTATION, {
    input: { email, password },
  });
  return data.login;
}

export async function signupRequest(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await gqlRequest<{ signup: AuthResponse }>(SIGNUP_MUTATION, {
    input: { name, email, password },
  });
  return data.signup;
}
