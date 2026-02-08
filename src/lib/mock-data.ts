export interface Device {
  id: string;
  name: string;
  model: string;
  androidVersion: string;
  status: "online" | "offline";
  battery: number;
  isCharging: boolean;
  wifiNetwork: string;
  wifiStrength: number;
  storageUsed: number;
  storageTotal: number;
  ramUsed: number;
  ramTotal: number;
  uptime: string;
  lastSeen: string;
  ip: string;
}

export const mockDevices: Device[] = [
  {
    id: "pixel-5-001",
    name: "Pixel 5 — Офис",
    model: "Google Pixel 5",
    androidVersion: "14",
    status: "online",
    battery: 87,
    isCharging: true,
    wifiNetwork: "Office_5G",
    wifiStrength: 92,
    storageUsed: 24.3,
    storageTotal: 128,
    ramUsed: 3.2,
    ramTotal: 8,
    uptime: "14д 7ч 32м",
    lastSeen: "Сейчас",
    ip: "192.168.1.105",
  },
  {
    id: "pixel-7-002",
    name: "Pixel 7 — Склад",
    model: "Google Pixel 7",
    androidVersion: "14",
    status: "online",
    battery: 64,
    isCharging: true,
    wifiNetwork: "Warehouse_WiFi",
    wifiStrength: 78,
    storageUsed: 56.1,
    storageTotal: 128,
    ramUsed: 4.1,
    ramTotal: 8,
    uptime: "3д 12ч 15м",
    lastSeen: "Сейчас",
    ip: "192.168.2.42",
  },
  {
    id: "samsung-a54-003",
    name: "Samsung A54 — Тест",
    model: "Samsung Galaxy A54",
    androidVersion: "13",
    status: "offline",
    battery: 12,
    isCharging: false,
    wifiNetwork: "—",
    wifiStrength: 0,
    storageUsed: 89.7,
    storageTotal: 128,
    ramUsed: 5.5,
    ramTotal: 6,
    uptime: "0д 0ч 0м",
    lastSeen: "2 часа назад",
    ip: "192.168.1.203",
  },
  {
    id: "pixel-6a-004",
    name: "Pixel 6a — Приёмная",
    model: "Google Pixel 6a",
    androidVersion: "14",
    status: "online",
    battery: 100,
    isCharging: true,
    wifiNetwork: "Reception_Net",
    wifiStrength: 95,
    storageUsed: 12.8,
    storageTotal: 64,
    ramUsed: 2.8,
    ramTotal: 6,
    uptime: "28д 3ч 11м",
    lastSeen: "Сейчас",
    ip: "192.168.3.88",
  },
];

export interface ActivityLog {
  id: string;
  action: string;
  device: string;
  user: string;
  timestamp: string;
  type: "connect" | "command" | "install" | "reboot" | "alert";
}

export const mockActivityLog: ActivityLog[] = [
  {
    id: "1",
    action: "Подключение к удалённому экрану",
    device: "Pixel 5 — Офис",
    user: "admin",
    timestamp: "2 мин назад",
    type: "connect",
  },
  {
    id: "2",
    action: "Установка приложения Telegram",
    device: "Pixel 7 — Склад",
    user: "admin",
    timestamp: "15 мин назад",
    type: "install",
  },
  {
    id: "3",
    action: "Перезагрузка устройства",
    device: "Samsung A54 — Тест",
    user: "admin",
    timestamp: "1 час назад",
    type: "reboot",
  },
  {
    id: "4",
    action: "Устройство перешло в офлайн",
    device: "Samsung A54 — Тест",
    user: "system",
    timestamp: "2 часа назад",
    type: "alert",
  },
  {
    id: "5",
    action: "Ввод текста через удалённую клавиатуру",
    device: "Pixel 6a — Приёмная",
    user: "admin",
    timestamp: "3 часа назад",
    type: "command",
  },
];
