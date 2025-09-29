import { useState, useEffect, createContext, useContext } from 'react';
import bcrypt from 'bcryptjs';
import { User, AuthState } from '../types/auth';

// Default admin user - in production, this should be in a secure database
const DEFAULT_ADMIN = {
  id: '1',
  email: 'ranul.liyanage@gmail.com',
  passwordHash: '$2b$10$gp85Y/ztsnTBMCPfOoRUq.NtgUeD3WF3bvMbrl6JEbXeZLWMUeEiO', // password: "Jimmy@789"
  name: 'Admin User'
};

const AuthContext = createContext<{
  authState: AuthState;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
} | null>(null);

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
  });

  useEffect(() => {
    // Check for existing session
    const savedAuth = localStorage.getItem('portfolioAuth');
    if (savedAuth) {
      try {
        const { user, timestamp } = JSON.parse(savedAuth);
        // Session expires after 24 hours
        if (Date.now() - timestamp < 24 * 60 * 60 * 1000) {
          setAuthState({
            isAuthenticated: true,
            user,
            isLoading: false,
          });
          return;
        } else {
          localStorage.removeItem('portfolioAuth');
        }
      } catch (error) {
        localStorage.removeItem('portfolioAuth');
      }
    }
    setAuthState(prev => ({ ...prev, isLoading: false }));
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // In a real app, this would be an API call
      if (email === DEFAULT_ADMIN.email) {
        const isValid = await bcrypt.compare(password, DEFAULT_ADMIN.passwordHash);
        if (isValid) {
          const user = { ...DEFAULT_ADMIN };
          delete (user as any).passwordHash;
          
          setAuthState({
            isAuthenticated: true,
            user,
            isLoading: false,
          });

          // Save session
          localStorage.setItem('portfolioAuth', JSON.stringify({
            user,
            timestamp: Date.now(),
          }));

          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
    });
    localStorage.removeItem('portfolioAuth');
  };

  return { authState, login, logout };
}

export { AuthContext };