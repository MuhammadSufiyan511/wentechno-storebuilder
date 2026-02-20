import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '@/api/client';
import { setToken } from '@/api/client';

type User = { id: number; name: string; email: string };
type Store = { id: number; store_name: string; slug: string; plan_id: number; theme_id: number; status: string } | null;

interface AuthState {
  user: User | null;
  store: Store | null;
  loading: boolean;
  error: string | null;
}

const defaultState: AuthState = { user: null, store: null, loading: true, error: null };

const AuthContext = createContext<AuthState & {
  login: (email: string, password: string) => Promise<void>;
  signup: (data: { name: string; email: string; password: string; store_name: string; plan_id?: number; theme_id?: number }) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
}>(null!);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(defaultState);

  const refresh = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setState((s) => ({ ...s, user: null, store: null, loading: false, error: null }));
      return;
    }
    try {
      const me = await api.auth.me();
      setState({
        user: { id: me.id, name: me.name, email: me.email },
        store: me.store_id != null ? { id: me.store_id, store_name: me.store_name!, slug: me.store_slug!, plan_id: me.plan_id, theme_id: me.theme_id, status: me.store_status } : null,
        loading: false,
        error: null,
      });
    } catch {
      setToken(null);
      setState({ user: null, store: null, loading: false, error: null });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(async (email: string, password: string) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    const res = await api.auth.login(email, password);
    setToken(res.token);
    setState({
      user: res.user as User,
      store: res.store as Store,
      loading: false,
      error: null,
    });
  }, []);

  const signup = useCallback(async (data: { name: string; email: string; password: string; store_name: string; plan_id?: number; theme_id?: number }) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    const res = await api.auth.signup(data);
    setToken(res.token);
    setState({
      user: res.user as User,
      store: res.store as Store,
      loading: false,
      error: null,
    });
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setState({ user: null, store: null, loading: false, error: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
