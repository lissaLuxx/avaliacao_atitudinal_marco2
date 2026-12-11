"use client";

import { createContext, useContext, useMemo } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = { toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * O tema vive no atributo data-theme do <html> (definido antes da hidratação
 * pelo script anti-FOUC). O provider só expõe a ação de alternar e persistir.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<ThemeContextValue>(
    () => ({
      toggleTheme: () => {
        const root = document.documentElement;
        const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {}
      },
    }),
    [],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  return ctx;
}
