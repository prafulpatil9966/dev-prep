import { STORAGE_KEYS } from "@/lib/constants";

// Runs before hydration so the correct theme class is already applied
// when React takes over — avoids a flash of the wrong theme.
const script = `
(function () {
  try {
    var key = ${JSON.stringify(STORAGE_KEYS.theme)};
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    if (isDark) document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
