import { STORAGE_KEYS } from "@/lib/constants";

export type ThemePreference = "light" | "dark" | "system";
export type FontSizePreference = "small" | "medium" | "large";

function readLocalStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocalStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode / quota) — preferences
    // simply won't persist, which is an acceptable degradation.
  }
  notifyListeners();
}

// A tiny pub/sub so components using `useSyncExternalStore` re-render when
// a preference changes in this tab (the native `storage` event only fires
// in *other* tabs).
type Listener = () => void;
const listeners = new Set<Listener>();

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeToPreferences(listener: Listener): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getStoredTheme(): ThemePreference {
  const value = readLocalStorage(STORAGE_KEYS.theme);
  return value === "light" || value === "dark" || value === "system" ? value : "system";
}

export function setStoredTheme(theme: ThemePreference): void {
  writeLocalStorage(STORAGE_KEYS.theme, theme);
}

export function getStoredFontSize(): FontSizePreference {
  const value = readLocalStorage(STORAGE_KEYS.fontSize);
  return value === "small" || value === "medium" || value === "large" ? value : "medium";
}

export function setStoredFontSize(size: FontSizePreference): void {
  writeLocalStorage(STORAGE_KEYS.fontSize, size);
}

