import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {User} from '../types/models';
import {readJson, STORAGE_KEYS, writeJson} from '../utils/storage';

interface AuthContextValue {
  currentUserEmail: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ok: boolean; message?: string}>;
  register: (email: string, password: string) => Promise<{ok: boolean; message?: string}>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const cachedUser = await readJson<string | null>(STORAGE_KEYS.currentUser, null);
      setCurrentUserEmail(cachedUser);
      setLoading(false);
    };

    void bootstrap();
  }, []);

  const register = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await readJson<User[]>(STORAGE_KEYS.users, []);

    if (users.some(u => u.email === normalizedEmail)) {
      return {ok: false, message: 'Email already registered.'};
    }

    users.push({email: normalizedEmail, password});
    await writeJson(STORAGE_KEYS.users, users);
    await writeJson(STORAGE_KEYS.currentUser, normalizedEmail);
    setCurrentUserEmail(normalizedEmail);

    return {ok: true};
  };

  const login = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = await readJson<User[]>(STORAGE_KEYS.users, []);

    const user = users.find(u => u.email === normalizedEmail);
    if (!user || user.password !== password) {
      return {ok: false, message: 'Invalid email or password.'};
    }

    await writeJson(STORAGE_KEYS.currentUser, normalizedEmail);
    setCurrentUserEmail(normalizedEmail);
    return {ok: true};
  };

  const logout = async () => {
    await writeJson(STORAGE_KEYS.currentUser, null);
    setCurrentUserEmail(null);
  };

  const value = useMemo(
    () => ({currentUserEmail, loading, login, register, logout}),
    [currentUserEmail, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
};
