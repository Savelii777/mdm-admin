"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Wifi,
  Battery,
  Server,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { DeviceCard } from "@/components/device-card";
import { StatCard } from "@/components/stat-card";
import { ActivityFeed } from "@/components/activity-feed";
import { mockDevices, mockActivityLog } from "@/lib/mock-data";

export default function DashboardPage() {
  const onlineDevices = mockDevices.filter((d) => d.status === "online").length;
  const totalDevices = mockDevices.length;
  const avgBattery = Math.round(
    mockDevices.reduce((a, d) => a + d.battery, 0) / totalDevices
  );

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-sm text-text-secondary mt-1">
            Обзор всех устройств и состояния системы
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 bg-success-soft rounded-xl"
        >
          <div className="w-2 h-2 bg-success rounded-full animate-pulse-dot" />
          <span className="text-sm text-success font-medium">
            Система работает
          </span>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Устройства"
          value={totalDevices}
          subtitle={`${onlineDevices} онлайн`}
          icon={Smartphone}
          trend={{ value: 25, positive: true }}
          color="accent"
          index={0}
        />
        <StatCard
          title="Онлайн"
          value={`${Math.round((onlineDevices / totalDevices) * 100)}%`}
          subtitle={`${onlineDevices} из ${totalDevices}`}
          icon={Wifi}
          color="success"
          index={1}
        />
        <StatCard
          title="Ср. батарея"
          value={`${avgBattery}%`}
          subtitle="Все на зарядке"
          icon={Battery}
          color="warning"
          index={2}
        />
        <StatCard
          title="Аптайм"
          value="99.2%"
          subtitle="За последние 7 дней"
          icon={Server}
          trend={{ value: 0.5, positive: true }}
          color="accent"
          index={3}
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Devices */}
        <div className="xl:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between"
          >
            <h2 className="text-lg font-semibold text-text-primary">
              Устройства
            </h2>
            <button className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer">
              Все устройства
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockDevices.map((device, i) => (
              <DeviceCard key={device.id} device={device} index={i} />
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between"
          >
            <h2 className="text-lg font-semibold text-text-primary">
              Активность
            </h2>
            <div className="flex items-center gap-1 text-xs text-text-tertiary">
              <TrendingUp className="w-3 h-3" />
              <span>Сегодня</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-bg-card border border-border-primary rounded-2xl p-4"
          >
            <ActivityFeed logs={mockActivityLog} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
