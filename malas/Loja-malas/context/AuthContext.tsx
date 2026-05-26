"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// ===========================================
// TYPES
// ===========================================

interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
}

interface AuthContextType {
  user: User | null;
  session: any;
  loading: boolean;
  authLoading: boolean;

  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    email: string,
    password: string,
    metadata?: { name?: string }
  ) => Promise<void>;
  signOut: () => Promise<void>;
}

// ===========================================
// CONTEXT
// ===========================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve estar dentro do AuthProvider");
  }
  return context;
}

// ===========================================
// STORAGE KEYS
// ===========================================

const AUTH_STORAGE_KEY = 'auth_user';
const USERS_STORAGE_KEY = 'auth_users'; // Simple user database in localStorage

// ===========================================
// HELPERS
// ===========================================

function getStoredUsers(): Record<string, any> {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveStoredUsers(users: Record<string, any>) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// ===========================================
// PROVIDER
// ===========================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  // ===========================================
  // LOGIN EMAIL
  // ===========================================

  const signInWithEmail = async (email: string, password: string) => {
    if (authLoading) return;

    setAuthLoading(true);

    try {
      const users = getStoredUsers();
      const userKey = email.toLowerCase();

      if (!users[userKey] || users[userKey].password !== password) {
        throw new Error("Email ou senha inválidos");
      }

      const newUser: User = {
        id: users[userKey].id,
        email: users[userKey].email,
        name: users[userKey].name,
      };

      setUser(newUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch (err: any) {
      console.error("Erro login:", err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  // ===========================================
  // REGISTER
  // ===========================================

  const signUpWithEmail = async (
    email: string,
    password: string,
    metadata?: { name?: string }
  ) => {
    if (authLoading) return;

    setAuthLoading(true);

    try {
      const users = getStoredUsers();
      const userKey = email.toLowerCase();

      if (users[userKey]) {
        throw new Error("Email já cadastrado");
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        name: metadata?.name,
      };

      users[userKey] = {
        id: newUser.id,
        email,
        password,
        name: metadata?.name,
      };

      saveStoredUsers(users);
      setUser(newUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch (err: any) {
      console.error("Erro registro:", err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  // ===========================================
  // LOGOUT
  // ===========================================

  const signOut = async () => {
    try {
      setUser(null);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (err) {
      console.error("Erro logout:", err);
    }
  };

  // ===========================================
  // PROVIDER
  // ===========================================

  return (
    <AuthContext.Provider
      value={{
        user,
        session: user ? { user } : null,
        loading,
        authLoading,
        signInWithEmail,
        signUpWithEmail,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
