"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme}>
      <span className="in-data-[theme=dark]:hidden">Tema escuro</span>
      <span className="hidden in-data-[theme=dark]:inline">Tema claro</span>
    </Button>
  );
}
