"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; positive: boolean };
  color?: "accent" | "success" | "warning" | "danger";
  index?: number;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = "accent",
  index = 0,
}: StatCardProps) {
  const colorMap = {
    accent: {
      bg: "bg-accent-soft",
      text: "text-accent",
      border: "border-accent/20",
    },
    success: {
      bg: "bg-success-soft",
      text: "text-success",
      border: "border-success/20",
    },
    warning: {
      bg: "bg-warning-soft",
      text: "text-warning",
      border: "border-warning/20",
    },
    danger: {
      bg: "bg-danger-soft",
      text: "text-danger",
      border: "border-danger/20",
    },
  };

  const c = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className={`relative bg-bg-card border border-border-primary rounded-2xl p-5 hover:${c.border} transition-all duration-300 overflow-hidden`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br from-accent/5 to-transparent -translate-y-1/2 translate-x-1/2" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs text-text-tertiary font-medium uppercase tracking-wider mb-1">
            {title}
          </p>
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.08 + 0.2 }}
            className="text-3xl font-bold text-text-primary"
          >
            {value}
          </motion.p>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-xs font-semibold ${
                  trend.positive ? "text-success" : "text-danger"
                }`}
              >
                {trend.positive ? "+" : ""}
                {trend.value}%
              </span>
              <span className="text-xs text-text-tertiary">за неделю</span>
            </div>
          )}
        </div>
        <div className={`${c.bg} p-3 rounded-xl`}>
          <Icon className={`w-5 h-5 ${c.text}`} />
        </div>
      </div>
    </motion.div>
  );
}
