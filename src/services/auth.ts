import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const LEGACY_AUTH_KEY = "ohanapark_auth";

export interface AuthSession {
  user: string;
  email: string | null;
  userId: string;
  loggedAt: string;
}

function mapSession(session: Session | null): AuthSession | null {
  const user = session?.user;

  if (!user) return null;

  return {
    user: user.email ?? "Usuário Ohana",
    email: user.email ?? null,
    userId: user.id,
    loggedAt: new Date().toISOString(),
  };
}

function clearLegacyAuth() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(LEGACY_AUTH_KEY);
  }
}

export const authService = {
  async login(email: string, password: string): Promise<AuthSession | null> {
    clearLegacyAuth();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      console.error("[AUTH] Falha no login:", error.message);
      return null;
    }

    return mapSession(data.session);
  },

  async logout(): Promise<void> {
    clearLegacyAuth();

    const { error } = await supabase.auth.signOut({ scope: "local" });

    if (error) {
      console.error("[AUTH] Falha ao sair:", error.message);
      throw error;
    }
  },

  async current(): Promise<AuthSession | null> {
    clearLegacyAuth();

    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      console.error("[AUTH] Falha ao recuperar sessão:", error.message);
      return null;
    }

    return mapSession(session);
  },

  onChange(callback: (session: AuthSession | null) => void): () => void {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(mapSession(session));
    });

    return () => subscription.unsubscribe();
  },
};
