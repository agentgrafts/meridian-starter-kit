import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const THEMES = ["dark", "paper", "white"] as const;
export type Theme = (typeof THEMES)[number];

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const THEME_STORAGE_KEY = "meridian.theme";

const THEME_COLOR: Record<Theme, string> = {
  dark: "#0a0a0b",
  paper: "#f4f2ec",
  white: "#ffffff",
};

function isTheme(value: string | null | undefined): value is Theme {
  return value === "dark" || value === "paper" || value === "white";
}

function normalizeTheme(value: string | null | undefined, fallback: Theme): Theme {
  if (value === "light") return "paper";
  return isTheme(value) ? value : fallback;
}

export function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme === "dark" ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
}

function readStoredTheme(fallback: Theme): Theme {
  if (typeof window === "undefined") return fallback;
  return normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY), fallback);
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  locked = false,
}: {
  children: ReactNode;
  defaultTheme?: Theme;
  locked?: boolean;
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    if (locked) {
      setThemeState("dark");
      applyThemeClass("dark");
      return;
    }
    const next = readStoredTheme(defaultTheme);
    setThemeState(next);
    applyThemeClass(next);
  }, [defaultTheme, locked]);

  const setTheme = useCallback(
    (next: Theme) => {
      if (locked) return;
      setThemeState(next);
      applyThemeClass(next);
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    },
    [locked],
  );

  const toggleTheme = useCallback(() => {
    const index = THEMES.indexOf(theme);
    setTheme(THEMES[(index + 1) % THEMES.length]);
  }, [setTheme, theme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
