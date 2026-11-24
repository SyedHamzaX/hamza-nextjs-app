import Link from "next/link";
import { Headphones, Monitor, Keyboard, Laptop, Cpu, Cable, ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    id: "audio",
    name: "Audio & Acoustics",
    description: "Studio monitors, active noise-canceling headphones, and high-fidelity IEMs.",
    count: 18,
    icon: Headphones,
    color: "from-blue-500 to-indigo-600",
    bgLight: "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
  },
  {
    id: "displays",
    name: "Displays & Visuals",
    description: "Curved ultra-wide panels, 4K reference monitors, and ergonomic display arms.",
    count: 12,
    icon: Monitor,
    color: "from-indigo-500 to-purple-600",
    bgLight: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
  },
  {
    id: "keyboards",
    name: "Peripherals & Keyboards",
    description: "Custom mechanical boards, tactile switches, PBT keycaps, and precision desk mats.",
    count: 24,
    icon: Keyboard,
    color: "from-purple-500 to-pink-600",
    bgLight: "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400",
  },
  {
    id: "computing",
    name: "Computing & Silicon",
    description: "High-performance developer workstations, edge-AI servers, and portable ultrabooks.",
    count: 9,
    icon: Laptop,
    color: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
  },
  {
    id: "accessories",
    name: "Docks & Expansion",
    description: "Thunderbolt 4 hubs, high-speed multi-port docks, and GaN fast chargers.",
    count: 15,
    icon: Cpu,
    color: "from-amber-500 to-orange-600",
    bgLight: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
  },
  {
    id: "cables",
    name: "Connectivity & Cables",
    description: "Braided 40Gbps USB4 cables, optical HDMI 2.1 leads, and cable management tools.",
    count: 31,
    icon: Cable,
    color: "from-rose-500 to-red-600",
    bgLight: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
  },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Product Categories
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Structured taxonomy & departments organized by <strong className="font-semibold text-zinc-800 dark:text-zinc-200">Syed Hamza Hasan</strong>.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            {CATEGORIES.length} Departments
          </span>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-blue-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${cat.bgLight} group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {cat.count} items
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform"
                >
                  Explore {cat.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
