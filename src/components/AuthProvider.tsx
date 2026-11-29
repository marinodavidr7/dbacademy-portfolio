'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  GoogleAuthProvider,
  browserPopupRedirectResolver,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase/client';

type AuthCtx = {
  user: User | null;
  loading: boolean;
  error: string | null;
  getToken: () => Promise<string | null>;
  signInGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    try {
      const auth = getFirebaseAuth();
      if (auth.currentUser) {
        queueMicrotask(() => {
          if (!active) return;
          setUser(auth.currentUser);
          setLoading(false);
        });
      }

      unsubscribe = onAuthStateChanged(
        auth,
        (u) => {
          if (!active) return;
          setUser(u);
          setError(null);
          setLoading(false);
        },
        (err) => {
          if (!active) return;
          setError(err instanceof Error ? err.message : 'Error inicializando Firebase Auth');
          setLoading(false);
        }
      );
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Firebase Auth no configurado';
      queueMicrotask(() => {
        if (!active) return;
        setError(message);
        setLoading(false);
      });
    }

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const value = useMemo<AuthCtx>(
    () => ({
      user,
      loading,
      error,
      getToken: async () => {
        const current = getFirebaseAuth().currentUser ?? user;
        return current ? current.getIdToken() : null;
      },
      signInGoogle: async () => {
        const auth = getFirebaseAuth();
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const cred = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
        setUser(cred.user);
        setError(null);
        setLoading(false);
      },
      logout: async () => {
        await signOut(getFirebaseAuth());
        setUser(null);
      },
    }),
    [user, loading, error]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
