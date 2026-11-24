import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Clean existing
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Create Categories
  const hardware = await prisma.category.create({
    data: {
      name: "Computer Hardware & Peripherals",
      description: "Keyboards, mice, SSDs, docks, and PC workstation components.",
    },
  });

  const networking = await prisma.category.create({
    data: {
      name: "Networking Equipment",
      description: "Routers, switches, Cat6 patch cables, and access points.",
    },
  });

  const electronics = await prisma.category.create({
    data: {
      name: "Electronics & Audio",
      description: "Headphones, wireless audio, microphones, and mobile gear.",
    },
  });

  const office = await prisma.category.create({
    data: {
      name: "Office Furniture & Supplies",
      description: "Ergonomic desk chairs, standing desks, lamps, and organizers.",
    },
  });

  const gaming = await prisma.category.create({
    data: {
      name: "Gaming & Displays",
      description: "High refresh-rate monitors, controllers, and battle station gear.",
    },
  });

  // Create Products
  const products = [
    {
      name: "Ergonomic Mechanical Keyboard (Hot-Swap)",
      description: "75% layout, PBT keycaps, pre-lubed switches, and RGB backlighting.",
      price: 14500,
      quantity: 28,
      categoryId: hardware.id,
    },
    {
      name: "Ultra-Wide 34\" Curved 144Hz Monitor",
      description: "WQHD IPS display with 99% sRGB color gamut and USB-C 90W PD.",
      price: 78000,
      quantity: 9,
      categoryId: gaming.id,
    },
    {
      name: "Active Noise-Cancelling Headphones Pro",
      description: "Hybrid ANC with 40-hour battery life and multi-device Bluetooth pairing.",
      price: 22000,
      quantity: 4, // LOW STOCK
      categoryId: electronics.id,
    },
    {
      name: "Dual-Band Wi-Fi 6 Gigabit Router",
      description: "OFDMA, beamforming, and 4 high-gain antennas for 3000Mbps throughput.",
      price: 16500,
      quantity: 3, // LOW STOCK
      categoryId: networking.id,
    },
    {
      name: "High-Back Mesh Ergonomic Office Chair",
      description: "Adjustable 3D armrests, dynamic lumbar support, and breathable mesh.",
      price: 36000,
      quantity: 14,
      categoryId: office.id,
    },
    {
      name: "10-in-1 USB-C Dual-HDMI Docking Station",
      description: "Dual 4K@60Hz display support, 1Gbps Ethernet, and 100W Power Delivery.",
      price: 9800,
      quantity: 35,
      categoryId: hardware.id,
    },
    {
      name: "2TB PCIe 4.0 NVMe Solid State Drive",
      description: "Blazing fast 7400MB/s sequential read speed with aluminium heatsink.",
      price: 28500,
      quantity: 2, // LOW STOCK
      categoryId: hardware.id,
    },
    {
      name: "Smart LED Minimalist Desk Lamp",
      description: "Touch dimming, 5 color temperatures, and Qi wireless charging base.",
      price: 6400,
      quantity: 0, // OUT OF STOCK
      categoryId: office.id,
    },
    {
      name: "Cat6 Shielded Patch Cable (20 Meters)",
      description: "Heavy-duty snagless boots, pure copper conductors, 550MHz tested.",
      price: 1800,
      quantity: 65,
      categoryId: networking.id,
    },
    {
      name: "Wireless Precision Ergonomic Mouse",
      description: "Dual wireless modes (2.4GHz + BT), hyper-fast scroll wheel, 4000 DPI.",
      price: 7500,
      quantity: 19,
      categoryId: hardware.id,
    },
  ];

  for (const prod of products) {
    await prisma.product.create({ data: prod });
  }

  console.log("Seeding finished successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
