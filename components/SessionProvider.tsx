"use client";

import { createContext, useContext, useEffect, useState } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher';
}

interface SessionContextType {
  user: User | null;
  isLoading: boolean;
  logout: () => void;
  refreshSession: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = async () => {
    try {
      setIsLoading(true);
      
      // Check session via API route
      const response = await fetch('/api/auth/session');
      
      if (response.ok) {
        const session = await response.json();
        setUser(session.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Session refresh error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      // Redirect to login will be handled by the server
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  useEffect(() => {
    refreshSession();
    
    // Set up periodic session validation (every 5 minutes)
    const interval = setInterval(refreshSession, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <SessionContext.Provider value={{ user, isLoading, logout, refreshSession }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}
