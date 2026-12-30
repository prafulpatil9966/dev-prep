"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  getStoredTheme,
  setStoredTheme,
  subscribeToPreferences,
  type ThemePreference,
} from "@/lib/storage/preferences";

type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// Keep in sync with the colors in globals.css / the inline anti-flash script.
const LIGHT_STATUS_BAR = "#f7f3ec";
const DARK_STATUS_BAR = "#17150f";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

function subscribeToSystemTheme(onChange: () => void) {
  const media = window.matchMedia(DARK_MEDIA_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSystemThemeSnapshot() {
  return window.matchMedia(DARK_MEDIA_QUERY).matches;
}

function resolveTheme(preference: ThemePreference, prefersDark: boolean): ResolvedTheme {
  return preference === "system" ? (prefersDark ? "dark" : "light") : preference;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // `useSyncExternalStore` (rather than state + effect) keeps the server
  // snapshot explicit, so there's no "set state after mount" render.
  const theme = useSyncExternalStore<ThemePreference>(
    subscribeToPreferences,
    getStoredTheme,
    () => "system"
  );
  const prefersDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemThemeSnapshot,
    () => false
  );

  const resolvedTheme = resolveTheme(theme, prefersDark);

  // Reflect the resolved theme on <html> and the iOS status bar color.
  // This is idempotent with the blocking anti-flash script, so it never
  // causes a visible flash.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", resolvedTheme === "dark" ? DARK_STATUS_BAR : LIGHT_STATUS_BAR);
  }, [resolvedTheme]);

  const setTheme = useCallback((next: ThemePreference) => {
    setStoredTheme(next);
  }, []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeContext must be used within a ThemeProvider");
  return ctx;
}

