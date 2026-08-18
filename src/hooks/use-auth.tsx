import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { authService, type AuthSession } from "@/services/auth";

interface AuthContextValue {
  session: AuthSession | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  ready: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    authService.current().then((currentSession) => {
      if (!active) return;
      setSession(currentSession);
      setReady(true);
    });

    const unsubscribe = authService.onChange((nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setReady(true);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const nextSession = await authService.login(email, password);

    if (!nextSession) return false;

    setSession(nextSession);
    return true;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({ session, login, logout, ready }),
    [session, login, logout, ready],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return ctx;
}
