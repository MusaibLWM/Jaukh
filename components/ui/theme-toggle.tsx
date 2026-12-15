"use client";

import { Moon, Sun } from "lucide-react";
import { themeStorageKey } from "@/lib/theme";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The active page can still switch when storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}>
      <span className="theme-toggle-light">
        <Sun size={20} aria-hidden="true" />
        <span className="sr-only">Light mode</span>
      </span>
      <span className="theme-toggle-dark">
        <Moon size={20} aria-hidden="true" />
        <span className="sr-only">Dark mode</span>
      </span>
    </button>
  );
}
