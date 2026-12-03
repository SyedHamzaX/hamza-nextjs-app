import { Category, Product } from "@/types/inventory";

export const LOW_STOCK_THRESHOLD = 5;

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Peripherals",
    description: "Mechanical keyboards, wireless mice, webcams, and desk accessories.",
    createdAt: "2026-11-10",
  },
  {
    id: "cat-2",
    name: "Displays",
    description: "Ultrawide monitors, 4K studio panels, and monitor mounting arms.",
    createdAt: "2026-11-12",
  },
  {
    id: "cat-3",
    name: "Networking",
    description: "Wi-Fi 6 routers, managed switches, and Cat6 Ethernet cabling.",
    createdAt: "2026-11-14",
  },
  {
    id: "cat-4",
    name: "Audio",
    description: "Noise-cancelling headphones, studio microphones, and speakers.",
    createdAt: "2026-11-16",
  },
  {
    id: "cat-5",
    name: "Storage & Memory",
    description: "NVMe SSDs, external drives, and DDR5 RAM modules.",
    createdAt: "2026-11-18",
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Keychron K2 Pro Mechanical Keyboard",
    description: "Wireless 75% hot-swappable mechanical keyboard with PBT keycaps.",
    categoryId: "cat-1",
    price: 24500,
    quantity: 18,
    createdAt: "2026-11-28",
  },
  {
    id: "prod-2",
    name: "LG 34-inch UltraWide QHD Monitor",
    description: "144Hz curved IPS display with HDR10 and USB-C power delivery.",
    categoryId: "cat-2",
    price: 89000,
    quantity: 4,
    createdAt: "2026-11-29",
  },
  {
    id: "prod-3",
    name: "Logitech MX Master 3S Mouse",
    description: "8000 DPI quiet-click wireless ergonomic productivity mouse.",
    categoryId: "cat-1",
    price: 21000,
    quantity: 14,
    createdAt: "2026-11-30",
  },
  {
    id: "prod-4",
    name: "TP-Link Archer AX55 Wi-Fi 6 Router",
    description: "Dual-band gigabit AX3000 wireless router with 4 external antennas.",
    categoryId: "cat-3",
    price: 17500,
    quantity: 3,
    createdAt: "2026-12-01",
  },
  {
    id: "prod-5",
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation with 30-hour battery life.",
    categoryId: "cat-4",
    price: 74000,
    quantity: 2,
    createdAt: "2026-12-01",
  },
  {
    id: "prod-6",
    name: "Samsung 990 PRO 2TB NVMe SSD",
    description: "PCIe 4.0 M.2 internal solid state drive up to 7450 MB/s.",
    categoryId: "cat-5",
    price: 42000,
    quantity: 11,
    createdAt: "2026-12-02",
  },
  {
    id: "prod-7",
    name: "Anker 10-in-1 USB-C Hub",
    description: "Dual HDMI output, gigabit Ethernet, SD reader, and 100W PD.",
    categoryId: "cat-1",
    price: 11500,
    quantity: 5,
    createdAt: "2026-12-02",
  },
  {
    id: "prod-8",
    name: "HyperX QuadCast S Microphone",
    description: "USB condenser microphone with anti-vibration shock mount.",
    categoryId: "cat-4",
    price: 32000,
    quantity: 9,
    createdAt: "2026-12-03",
  },
];
