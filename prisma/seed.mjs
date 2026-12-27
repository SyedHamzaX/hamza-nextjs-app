import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = ["Audio", "Displays", "Peripherals", "Computing"];

const products = [
  {
    name: "Studio Headphones",
    description: "Over-ear wired headphones for everyday listening.",
    price: 6500,
    quantity: 12,
    category: "Audio",
  },
  {
    name: "USB Microphone",
    description: "Plug-and-play microphone for calls and recordings.",
    price: 9200,
    quantity: 6,
    category: "Audio",
  },
  {
    name: "24-inch Monitor",
    description: "Full HD display for work and study desks.",
    price: 28500,
    quantity: 8,
    category: "Displays",
  },
  {
    name: "Wireless Keyboard",
    description: "Compact wireless keyboard with a numeric keypad.",
    price: 4800,
    quantity: 15,
    category: "Peripherals",
  },
  {
    name: "Gaming Mouse",
    description: "Six-button optical mouse with adjustable sensitivity.",
    price: 3600,
    quantity: 4,
    category: "Peripherals",
  },
  {
    name: "Laptop Stand",
    description: "Aluminum stand that lifts a laptop to eye level.",
    price: 3200,
    quantity: 20,
    category: "Computing",
  },
];

async function main() {
  const existingCategories = await prisma.category.count();
  const existingProducts = await prisma.product.count();

  if (existingCategories > 0 || existingProducts > 0) {
    console.log(
      `Seed skipped: database already has ${existingCategories} categories, ${existingProducts} products.`
    );
    return;
  }

  for (const name of categories) {
    await prisma.category.create({ data: { name } });
  }

  const categoryRows = await prisma.category.findMany();
  const categoryIds = new Map(categoryRows.map((item) => [item.name, item.id]));

  const data = products.map(({ category, ...product }) => {
    const categoryId = categoryIds.get(category);
    if (!categoryId) throw new Error(`Missing seeded category: ${category}`);
    return { ...product, categoryId };
  });

  await prisma.product.createMany({ data });

  const [categoryCount, productCount] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
  ]);
  console.log(`Seed complete: ${categoryCount} categories, ${productCount} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
