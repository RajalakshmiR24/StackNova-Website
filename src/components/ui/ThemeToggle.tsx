"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = !mounted || theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-slate-dark/80 text-fg transition-all duration-300 hover:border-purple-electric/60 hover:text-purple-electric ${className}`}
    >
      <Sun className="hidden h-[18px] w-[18px] text-gold-soft dark:block" />
      <Moon className="block h-[18px] w-[18px] text-[#0B1033] dark:hidden" />
    </button>
  );
}

