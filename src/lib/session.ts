"use client";

import { useEffect, useState } from "react";

const KEY = "stardust-session";

export type Session = { email: string };

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.email === "string") return parsed;
    return null;
  } catch {
    return null;
  }
}

export function setSession(email: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify({ email }));
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}

export function useSession(): { session: Session | null; mounted: boolean } {
  const [session, setSessionState] = useState<Session | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // One-time mount flip so SSR/client markup matches before reading localStorage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessionState(getSession());
    setMounted(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY && e.key !== null) return;
      setSessionState(getSession());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { session, mounted };
}
