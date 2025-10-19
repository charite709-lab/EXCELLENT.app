"use client";

import { useTheme } from "next-themes";
import React from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const current = theme === "system" ? systemTheme : theme;

  return (
    <div className="flex items-center gap-2">
      <Button
        aria-label="Toggle theme"
        variant="ghost"
        size="icon"
        onClick={() => setTheme(current === "dark" ? "light" : "dark")}
      >
        {current === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
      <select
        aria-label="Select theme"
        className="h-9 rounded-md border bg-background px-2 text-sm"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}
