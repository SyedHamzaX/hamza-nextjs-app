import { Star, Plus, Check, Laptop, Headphones, Monitor, Cpu, Keyboard } from "lucide-react";

const PRODUCTS = [
  {
    id: "prod-1",
    name: "Noise-Canceling Wireless Studio Pro",
    category: "Audio",
    price: 299.99,
    rating: 4.9,
    reviews: 128,
    stock: "In Stock",
    icon: Headphones,
    description: "Flagship active noise-canceling headphones with 40-hour battery life and spatial audio.",
  },
  {
    id: "prod-2",
    name: "Ultra-Wide 34\" Curved Studio Display",
    category: "Displays",
    price: 749.00,
    rating: 4.8,
    reviews: 94,
    stock: "In Stock",
    icon: Monitor,
    description: "WQHD 144Hz curved monitor featuring 99% DCI-P3 color gamut and single-cable 90W USB-C.",
  },
  {
    id: "prod-3",
    name: "Apex 75% Custom Mechanical Keyboard",
    category: "Peripherals",
    price: 169.50,
    rating: 4.9,
    reviews: 215,
    stock: "In Stock",
    icon: Keyboard,
    description: "CNC aluminum case, hot-swappable switches, PBT keycaps, and custom acoustic dampening.",
  },
  {
    id: "prod-4",
    name: "Neural Workstation X1 Laptop",
    category: "Computing",
    price: 1899.00,
    rating: 5.0,
    reviews: 42,
    stock: "Low Stock",
    icon: Laptop,
    description: "Next-generation multi-core processor, 64GB unified memory, and edge AI acceleration.",
  },
  {
    id: "prod-5",
    name: "Pro Thunderbolt 4 Docking Station",
    category: "Accessories",
    price: 219.00,
    rating: 4.7,
    reviews: 67,
    stock: "In Stock",
    icon: Cpu,
    description: "Dual 4K display support, 10Gbps Ethernet, UHS-II SD slot, and 100W power pass-through.",
  },
  {
    id: "prod-6",
    name: "Audiophile Reference In-Ear Monitors",
    category: "Audio",
    price: 149.99,
    rating: 4.8,
    reviews: 83,
    stock: "In Stock",
    icon: Headphones,
    description: "Hybrid dual-driver acoustics tuned for natural timbre and pinpoint soundstage imaging.",
  },
];

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Products Catalog
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Curated hardware & gear curated by <strong className="font-semibold text-zinc-800 dark:text-zinc-200">Syed Hamza Hasan</strong>.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
            {PRODUCTS.length} Products Available
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((product) => {
          const Icon = product.icon;
          return (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-blue-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {product.category}
                  </span>
                  <span
                    className={`inline-flex items-center text-xs font-medium ${
                      product.stock === "In Stock"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    <Check className="mr-1 h-3 w-3" />
                    {product.stock}
                  </span>
                </div>

                <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 group-hover:scale-105 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {product.name}
                </h3>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="ml-1 font-semibold text-zinc-800 dark:text-zinc-200">{product.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{product.reviews} reviews</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                <div>
                  <span className="text-xs text-zinc-400 block">Price</span>
                  <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-all hover:scale-105"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
