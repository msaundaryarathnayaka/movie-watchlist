import type { AuthSession } from '../types/auth';

// DEMO ONLY: these are not real credentials. Client-side code is visible to anyone,
// so a real app must check passwords on a server, never in the browser.
const DEMO_USERNAME = 'demo';
const DEMO_PASSWORD = 'watchlist123';

const SESSION_LENGTH_MS = 30 * 60 * 1000; // 30 minutes
const SIMULATED_DELAY_MS = 600;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Simulates POST /auth/login and returns a fake token on success */
export async function login(username: string, password: string): Promise<AuthSession> {
  await delay(SIMULATED_DELAY_MS);

  if (username.trim().toLowerCase() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error('Invalid username or password.');
  }

  return {
    token: `demo-token-${crypto.randomUUID()}`,
    user: { username: DEMO_USERNAME, displayName: 'Demo User' },
    expiresAt: Date.now() + SESSION_LENGTH_MS,
  };
}