"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Battery,
  BatteryCharging,
  Wifi,
  HardDrive,
  Cpu,
  Clock,
  Camera,
  RotateCcw,
  Type,
  Power,
  Volume2,
  Volume1,
  Home,
  ChevronLeft,
  Square,
  Smartphone,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { mockDevices } from "@/lib/mock-data";

export default function DeviceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const device = mockDevices.find((d) => d.id === id);

  if (!device) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-text-secondary">Устройство не найдено</p>
      </div>
    );
  }

  const isOnline = device.status === "online";

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <Link href="/devices">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-bg-tertiary border border-border-primary rounded-xl hover:border-accent transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-text-secondary" />
          </motion.button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-text-primary">
              {device.name}
            </h1>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                isOnline
                  ? "bg-success-soft text-success"
                  : "bg-danger-soft text-danger"
              }`}
            >
              {isOnline ? "Онлайн" : "Офлайн"}
            </span>
          </div>
          <p className="text-sm text-text-secondary">{device.model} — Android {device.androidVersion}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Remote screen */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="xl:col-span-2 space-y-4"
        >
          <div className="bg-bg-card border border-border-primary rounded-2xl p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Удалённый экран
              </h2>
              {isOnline && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-dot" />
                  <span className="text-xs text-success font-medium">
                    Подключено
                  </span>
                </div>
              )}
            </div>

            {/* Phone screen placeholder */}
            <div className="relative mx-auto" style={{ maxWidth: 320 }}>
              <div className="relative bg-black rounded-[2.5rem] p-3 shadow-2xl border-2 border-border-primary">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10" />
                
                {/* Screen */}
                <div className="relative bg-gradient-to-br from-bg-tertiary to-bg-secondary rounded-[2rem] overflow-hidden" style={{ aspectRatio: "9/19.5" }}>
                  {isOnline ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-center"
                      >
                        <Smartphone className="w-12 h-12 text-accent mb-3 mx-auto" />
                        <p className="text-sm text-text-secondary font-medium">
                          Экран устройства
                        </p>
                        <p className="text-xs text-text-tertiary mt-1">
                          Трансляция в реальном времени
                        </p>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Power className="w-10 h-10 text-text-tertiary mb-2 mx-auto" />
                        <p className="text-sm text-text-tertiary">
                          Устройство офлайн
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-center gap-6 mt-4">
                {[
                  { icon: ChevronLeft, label: "Назад" },
                  { icon: Home, label: "Домой" },
                  { icon: Square, label: "Обзор" },
                ].map((btn) => (
                  <motion.button
                    key={btn.label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-bg-tertiary border border-border-primary text-text-secondary hover:text-accent hover:border-accent transition-all cursor-pointer"
                    title={btn.label}
                  >
                    <btn.icon className="w-4 h-4" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {[
              { icon: Camera, label: "Скриншот", color: "accent" },
              { icon: RotateCcw, label: "Перезагрузка", color: "warning" },
              { icon: Type, label: "Ввод текста", color: "accent" },
              { icon: Power, label: "Вкл/Выкл экран", color: "danger" },
            ].map((action, i) => (
              <motion.button
                key={action.label}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center gap-2 p-3 bg-bg-card border border-border-primary rounded-xl hover:border-accent/30 transition-all cursor-pointer"
              >
                <action.icon className={`w-4 h-4 text-${action.color}`} />
                <span className="text-sm text-text-secondary font-medium">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* Volume controls */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3"
          >
            <span className="text-sm text-text-secondary font-medium">Громкость:</span>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-bg-card border border-border-primary rounded-xl hover:border-accent/30 transition-all cursor-pointer"
              >
                <Volume1 className="w-4 h-4 text-text-secondary" />
              </motion.button>
              <div className="w-32 h-2 bg-bg-tertiary rounded-full overflow-hidden">
                <div className="w-3/5 h-full bg-accent rounded-full" />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-bg-card border border-border-primary rounded-xl hover:border-accent/30 transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-text-secondary" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Device Info Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {/* Battery */}
          <div className="bg-bg-card border border-border-primary rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
              Информация
            </h3>

            <div className="space-y-4">
              {/* Battery */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-success-soft rounded-lg">
                  {device.isCharging ? (
                    <BatteryCharging className="w-4 h-4 text-success" />
                  ) : (
                    <Battery className="w-4 h-4 text-success" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Батарея</span>
                    <span className="font-semibold text-text-primary">
                      {device.battery}%
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${device.battery}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-success rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* WiFi */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-soft rounded-lg">
                  <Wifi className="w-4 h-4 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Wi-Fi</span>
                    <span className="font-semibold text-text-primary">
                      {device.wifiNetwork}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${device.wifiStrength}%` }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Storage */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-warning-soft rounded-lg">
                  <HardDrive className="w-4 h-4 text-warning" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Память</span>
                    <span className="font-semibold text-text-primary">
                      {device.storageUsed} / {device.storageTotal} GB
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(device.storageUsed / device.storageTotal) * 100}%`,
                      }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-full bg-warning rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* RAM */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent-soft rounded-lg">
                  <Cpu className="w-4 h-4 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">RAM</span>
                    <span className="font-semibold text-text-primary">
                      {device.ramUsed} / {device.ramTotal} GB
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(device.ramUsed / device.ramTotal) * 100}%`,
                      }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="bg-bg-card border border-border-primary rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
              Детали
            </h3>
            {[
              { icon: Smartphone, label: "Модель", value: device.model },
              { icon: Globe, label: "Android", value: device.androidVersion },
              { icon: Wifi, label: "IP-адрес", value: device.ip },
              { icon: Clock, label: "Аптайм", value: device.uptime },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center justify-between py-2 border-b border-border-secondary last:border-0"
              >
                <div className="flex items-center gap-2 text-text-secondary">
                  <item.icon className="w-3.5 h-3.5" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
