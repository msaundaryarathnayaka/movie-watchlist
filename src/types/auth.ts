export interface User {
  username: string;
  displayName: string;
}

export interface AuthSession {
  token: string;
  user: User;
  expiresAt: number; // timestamp in milliseconds
}