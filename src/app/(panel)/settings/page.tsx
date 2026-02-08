"use client";

import { motion } from "framer-motion";
import { ThemeSwitcher } from "@/components/theme-switcher";
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Save,
  LogOut,
} from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [autoReconnect, setAutoReconnect] = useState(true);
  const [logging, setLogging] = useState(true);

  function Toggle({
    value,
    onChange,
  }: {
    value: boolean;
    onChange: (v: boolean) => void;
  }) {
    return (
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer ${
          value ? "bg-accent" : "bg-bg-tertiary border border-border-primary"
        }`}
      >
        <motion.div
          animate={{ x: value ? 20 : 2 }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
          className={`absolute top-1 w-4 h-4 rounded-full ${
            value ? "bg-text-inverse" : "bg-text-tertiary"
          }`}
        />
      </button>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-text-primary">Настройки</h1>
        <p className="text-sm text-text-secondary mt-1">
          Управление учётной записью и параметрами системы
        </p>
      </motion.div>

      {/* Theme */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-bg-card border border-border-primary rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-accent-soft rounded-lg">
            <Palette className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Тема оформления
            </h2>
            <p className="text-sm text-text-secondary">
              Выберите предпочитаемую тему
            </p>
          </div>
        </div>
        <ThemeSwitcher />
      </motion.div>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-bg-card border border-border-primary rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-accent-soft rounded-lg">
            <User className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Профиль
            </h2>
            <p className="text-sm text-text-secondary">
              Данные учётной записи
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
              Имя
            </label>
            <input
              type="text"
              defaultValue="Администратор"
              className="w-full px-4 py-2.5 bg-bg-input border border-border-primary rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              defaultValue="admin@mdm.io"
              className="w-full px-4 py-2.5 bg-bg-input border border-border-primary rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
            />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-bg-card border border-border-primary rounded-2xl p-6 space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent-soft rounded-lg">
            <Bell className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Уведомления и безопасность
            </h2>
            <p className="text-sm text-text-secondary">
              Настройте оповещения и параметры
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-text-tertiary" />
              <div>
                <p className="text-sm text-text-primary font-medium">
                  Push-уведомления
                </p>
                <p className="text-xs text-text-tertiary">
                  Алерты при офлайне, низком заряде
                </p>
              </div>
            </div>
            <Toggle value={notifications} onChange={setNotifications} />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border-secondary">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-text-tertiary" />
              <div>
                <p className="text-sm text-text-primary font-medium">
                  Автопереподключение
                </p>
                <p className="text-xs text-text-tertiary">
                  Автоматическое восстановление связи
                </p>
              </div>
            </div>
            <Toggle value={autoReconnect} onChange={setAutoReconnect} />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border-secondary">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-text-tertiary" />
              <div>
                <p className="text-sm text-text-primary font-medium">
                  Логирование действий
                </p>
                <p className="text-xs text-text-tertiary">
                  Запись всех операций оператора
                </p>
              </div>
            </div>
            <Toggle value={logging} onChange={setLogging} />
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-accent text-text-inverse font-semibold rounded-xl hover:bg-accent-hover transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Сохранить изменения
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-danger-soft text-danger font-semibold rounded-xl hover:bg-danger/20 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Выйти из системы
        </motion.button>
      </motion.div>
    </div>
  );
}
