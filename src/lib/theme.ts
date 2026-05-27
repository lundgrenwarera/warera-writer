export type ThemeChoice = "light" | "dark" | "system";

const STORE_KEY = "warera-writer.theme";

export function getStoredTheme(): ThemeChoice {
  try {
    const v = localStorage.getItem(STORE_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {}
  return "system";
}

export function setStoredTheme(choice: ThemeChoice) {
  try {
    if (choice === "system") localStorage.removeItem(STORE_KEY);
    else localStorage.setItem(STORE_KEY, choice);
  } catch {}
}

export function applyTheme(choice: ThemeChoice) {
  document.documentElement.classList.toggle("dark", resolveDark(choice));
}

function resolveDark(choice: ThemeChoice): boolean {
  if (choice === "dark") return true;
  if (choice === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
