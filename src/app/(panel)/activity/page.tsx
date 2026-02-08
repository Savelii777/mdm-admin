"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ActivityFeed } from "@/components/activity-feed";
import { mockActivityLog } from "@/lib/mock-data";

export default function ActivityPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-text-primary">Активность</h1>
        <p className="text-sm text-text-secondary mt-1">
          Журнал всех действий в системе
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-bg-card border border-border-primary rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Последние действия
          </h2>
          <div className="flex items-center gap-1 text-xs text-text-tertiary">
            <TrendingUp className="w-3 h-3" />
            <span>Все время</span>
          </div>
        </div>
        <ActivityFeed logs={[...mockActivityLog, ...mockActivityLog]} />
      </motion.div>
    </div>
  );
}
