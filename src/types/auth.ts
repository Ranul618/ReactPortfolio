export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}