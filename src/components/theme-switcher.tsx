"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Leaf } from "lucide-react";
import { useEffect, useState } from "react";

const themes = [
  { id: "light", label: "Светлая", icon: Sun, color: "#3b82f6" },
  { id: "dark", label: "Тёмная", icon: Moon, color: "#818cf8" },
  { id: "brand", label: "Фирменная", icon: Leaf, color: "#00DC6E" },
] as const;

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (compact) {
    const currentIndex = themes.findIndex((t) => t.id === theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    const CurrentIcon = themes[currentIndex]?.icon ?? Sun;

    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          document.documentElement.classList.add("theme-transition");
          setTheme(nextTheme.id);
          setTimeout(
            () =>
              document.documentElement.classList.remove("theme-transition"),
            500
          );
        }}
        className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-bg-tertiary border border-border-primary hover:border-accent transition-all duration-300 cursor-pointer"
        title={`Переключить на: ${nextTheme.label}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CurrentIcon className="w-4 h-4 text-accent" />
          </motion.div>
        </AnimatePresence>
      </motion.button>
    );
  }

  return (
    <div className="flex gap-2 p-1 bg-bg-tertiary rounded-2xl border border-border-primary">
      {themes.map((t) => {
        const Icon = t.icon;
        const isActive = theme === t.id;
        return (
          <motion.button
            key={t.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              document.documentElement.classList.add("theme-transition");
              setTheme(t.id);
              setTimeout(
                () =>
                  document.documentElement.classList.remove("theme-transition"),
                500
              );
            }}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
              isActive
                ? "text-text-inverse"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="theme-pill"
                className="absolute inset-0 rounded-xl"
                style={{ backgroundColor: t.color }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Icon className="w-4 h-4" />
              {t.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
