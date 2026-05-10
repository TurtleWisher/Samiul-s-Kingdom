"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      style={{
        position: "relative",
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        border: "1px solid var(--border)",
        background: "var(--muted)",
        cursor: "pointer",
        color: "var(--foreground)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.3s ease",
        outline: "none",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
        (e.currentTarget as HTMLButtonElement).style.background = "var(--card-hover)";
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1) rotate(15deg)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLButtonElement).style.background = "var(--muted)";
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1) rotate(0deg)";
      }}
    >
      {theme === "dark" ? (
        <Sun
          size={18}
          style={{
            color: "#f59e0b",
            transition: "all 0.3s ease",
          }}
        />
      ) : (
        <Moon
          size={18}
          style={{
            color: "#6366f1",
            transition: "all 0.3s ease",
          }}
        />
      )}
    </button>
  );
}