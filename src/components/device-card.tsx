"use client";

import { motion } from "framer-motion";
import {
  Battery,
  BatteryCharging,
  Wifi,
  WifiOff,
  HardDrive,
  MonitorSmartphone,
  Clock,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { Device } from "@/lib/mock-data";

function BatteryIcon({ battery, isCharging }: { battery: number; isCharging: boolean }) {
  if (isCharging) return <BatteryCharging className="w-4 h-4 text-success" />;
  if (battery > 50) return <Battery className="w-4 h-4 text-success" />;
  if (battery > 20) return <Battery className="w-4 h-4 text-warning" />;
  return <Battery className="w-4 h-4 text-danger" />;
}

function ProgressBar({ value, max, color = "accent" }: { value: number; max: number; color?: string }) {
  const pct = (value / max) * 100;
  const colorClass = pct > 80 ? "bg-danger" : pct > 60 ? "bg-warning" : `bg-${color}`;
  
  return (
    <div className="w-full h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        className={`h-full rounded-full ${colorClass === "bg-accent" ? "bg-accent" : colorClass}`}
      />
    </div>
  );
}

export function DeviceCard({
  device,
  index,
}: {
  device: Device;
  index: number;
}) {
  const isOnline = device.status === "online";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative"
    >
      <Link href={`/devices/${device.id}`}>
        <div className="relative bg-bg-card border border-border-primary rounded-2xl p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-lg cursor-pointer overflow-hidden">
          {/* Glow effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

          {/* Header */}
          <div className="relative flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`relative flex items-center justify-center w-11 h-11 rounded-xl ${
                  isOnline
                    ? "bg-accent-soft"
                    : "bg-bg-tertiary"
                }`}
              >
                <MonitorSmartphone
                  className={`w-5 h-5 ${
                    isOnline ? "text-accent" : "text-text-tertiary"
                  }`}
                />
                {isOnline && (
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-bg-card animate-pulse-dot" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-text-primary text-sm">
                  {device.name}
                </h3>
                <p className="text-xs text-text-tertiary">{device.model}</p>
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                isOnline
                  ? "bg-success-soft text-success"
                  : "bg-danger-soft text-danger"
              }`}
            >
              {isOnline ? "Онлайн" : "Офлайн"}
            </span>
          </div>

          {/* Stats grid */}
          <div className="relative grid grid-cols-2 gap-3 mb-4">
            {/* Battery */}
            <div className="flex items-center gap-2 px-3 py-2 bg-bg-tertiary/50 rounded-xl">
              <BatteryIcon battery={device.battery} isCharging={device.isCharging} />
              <div>
                <p className="text-xs text-text-tertiary">Батарея</p>
                <p className="text-sm font-semibold text-text-primary">
                  {device.battery}%
                </p>
              </div>
            </div>

            {/* WiFi */}
            <div className="flex items-center gap-2 px-3 py-2 bg-bg-tertiary/50 rounded-xl">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-accent" />
              ) : (
                <WifiOff className="w-4 h-4 text-text-tertiary" />
              )}
              <div>
                <p className="text-xs text-text-tertiary">Wi-Fi</p>
                <p className="text-sm font-semibold text-text-primary truncate max-w-[80px]">
                  {device.wifiNetwork}
                </p>
              </div>
            </div>
          </div>

          {/* Storage */}
          <div className="relative space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5 text-text-tertiary" />
                <span className="text-xs text-text-tertiary">Память</span>
              </div>
              <span className="text-xs text-text-secondary font-medium">
                {device.storageUsed} / {device.storageTotal} GB
              </span>
            </div>
            <ProgressBar
              value={device.storageUsed}
              max={device.storageTotal}
            />
          </div>

          {/* Footer */}
          <div className="relative flex items-center justify-between mt-4 pt-3 border-t border-border-secondary">
            <div className="flex items-center gap-1.5 text-xs text-text-tertiary">
              <Clock className="w-3 h-3" />
              <span>{device.lastSeen}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-tertiary">
              <Zap className="w-3 h-3" />
              <span>Android {device.androidVersion}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
