"use client";

import { useThemeStore } from "@/stores/theme-store";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-4 py-2 text-sm font-medium text-app shadow-soft transition hover:border-brand/40 hover:text-brand"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      <span>{theme === "light" ? "Dark" : "Light"} mode</span>
      <span className="text-xs font-semibold uppercase tracking-[0.18em]">
        {theme === "light" ? "Off" : "On"}
      </span>
    </button>
  );
}
