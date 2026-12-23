"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Stone is the default; Slate follows the system setting or this toggle.
export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Use the light theme" : "Use the dark theme"}
      className="inline-flex size-8 items-center justify-center self-center text-muted-foreground transition-colors hover:text-foreground"
    >
      {/* render a placeholder until mounted to avoid a hydration mismatch */}
      {mounted ? (
        dark ? <Sun className="size-4" /> : <Moon className="size-4" />
      ) : (
        <Moon className="size-4 opacity-0" />
      )}
    </button>
  );
}
