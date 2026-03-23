'use client';
import { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/lib/types';
import { db } from '@/lib/db';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<User | null>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// A mock authentication provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in session storage
    try {
      const storedUser = sessionStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Could not parse user from session storage', error);
      sessionStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string): Promise<User | null> => {
    setLoading(true);
    // Simulate an API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const foundUser = db.users.find((u) => u.email === email);
        if (foundUser) {
          setUser(foundUser);
          sessionStorage.setItem('user', JSON.stringify(foundUser));
          setLoading(false);
          resolve(foundUser);
        } else {
          setLoading(false);
          resolve(null);
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
