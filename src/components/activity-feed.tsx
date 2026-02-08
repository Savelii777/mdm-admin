"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Link2,
  Package,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import type { ActivityLog } from "@/lib/mock-data";

const typeConfig = {
  connect: {
    icon: Monitor,
    color: "text-accent",
    bg: "bg-accent-soft",
  },
  command: {
    icon: Link2,
    color: "text-accent",
    bg: "bg-accent-soft",
  },
  install: {
    icon: Package,
    color: "text-success",
    bg: "bg-success-soft",
  },
  reboot: {
    icon: RotateCcw,
    color: "text-warning",
    bg: "bg-warning-soft",
  },
  alert: {
    icon: AlertTriangle,
    color: "text-danger",
    bg: "bg-danger-soft",
  },
};

export function ActivityFeed({ logs }: { logs: ActivityLog[] }) {
  return (
    <div className="space-y-2">
      {logs.map((log, i) => {
        const config = typeConfig[log.type];
        const Icon = config.icon;

        return (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-bg-tertiary/50 transition-colors duration-200"
          >
            <div className={`${config.bg} p-2 rounded-lg mt-0.5`}>
              <Icon className={`w-4 h-4 ${config.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-text-primary font-medium">
                {log.action}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-text-tertiary">{log.device}</span>
                <span className="text-xs text-text-tertiary">•</span>
                <span className="text-xs text-text-tertiary">{log.user}</span>
              </div>
            </div>
            <span className="text-xs text-text-tertiary whitespace-nowrap">
              {log.timestamp}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
