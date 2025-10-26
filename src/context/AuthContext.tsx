import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, User, UserRole } from '@/types/auth';
import { toast } from 'sonner';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'kendi_auth_state';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Try to restore auth state from storage on mount
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      }
    } catch (e) {
      console.error('Failed to restore auth state:', e);
    }
  }, []);

  // Persist auth state changes to storage
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } catch (e) {
        console.error('Failed to persist auth state:', e);
      }
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.error('Failed to clear auth state:', e);
      }
    }
  }, [user]);

  const login = async (email: string, password: string, role: UserRole) => {
    // Mock login - replace with real API call
    if (email && password) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser({
        id: '1', // mock ID
        email,
        role,
        name: email.split('@')[0] // mock name from email
      });
      
      toast.success('Login successful!');
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (data: { 
    email: string;
    password: string;
    role: UserRole;
    name: string;
    phone?: string;
  }) => {
    // Mock registration - replace with real API call
    if (data.email && data.password && data.name) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser({
        id: '1', // mock ID
        email: data.email,
        role: data.role,
        name: data.name
      });
      
      toast.success('Registration successful!');
    } else {
      throw new Error('Invalid registration data');
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}