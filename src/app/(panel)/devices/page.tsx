"use client";

import { motion } from "framer-motion";
import { Search, Filter, Plus, Grid3X3, List } from "lucide-react";
import { useState } from "react";
import { DeviceCard } from "@/components/device-card";
import { mockDevices } from "@/lib/mock-data";

export default function DevicesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "online" | "offline">("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = mockDevices.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.model.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" || d.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Устройства</h1>
          <p className="text-sm text-text-secondary mt-1">
            Управление всеми подключёнными устройствами
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-4 py-2.5 bg-accent text-text-inverse font-medium rounded-xl hover:bg-accent-hover transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Добавить устройство
        </motion.button>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск устройств..."
            className="w-full pl-10 pr-4 py-2.5 bg-bg-input border border-border-primary rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 p-1 bg-bg-tertiary rounded-xl border border-border-primary">
          {(["all", "online", "offline"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                filter === f
                  ? "bg-accent text-text-inverse"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {f === "all" ? "Все" : f === "online" ? "Онлайн" : "Офлайн"}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 p-1 bg-bg-tertiary rounded-xl border border-border-primary">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              view === "grid"
                ? "bg-accent text-text-inverse"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView("list")}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              view === "list"
                ? "bg-accent text-text-inverse"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Device count */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2"
      >
        <Filter className="w-3.5 h-3.5 text-text-tertiary" />
        <span className="text-sm text-text-secondary">
          Найдено: <strong className="text-text-primary">{filtered.length}</strong> устройств
        </span>
      </motion.div>

      {/* Grid */}
      <div
        className={
          view === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            : "flex flex-col gap-3"
        }
      >
        {filtered.map((device, i) => (
          <DeviceCard key={device.id} device={device} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 bg-bg-tertiary rounded-2xl flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-text-tertiary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            Ничего не найдено
          </h3>
          <p className="text-sm text-text-secondary">
            Попробуйте изменить параметры поиска
          </p>
        </motion.div>
      )}
    </div>
  );
}
