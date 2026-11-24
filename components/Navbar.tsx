"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamepad2, Flame, Layers, BarChart3, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { name: "Explore", href: "/", icon: Sparkles },
  { name: "Games Catalog", href: "/products", icon: Gamepad2 },
  { name: "Genres", href: "/categories", icon: Layers },
  { name: "Command Center", href: "/dashboard", icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#090b10]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-600 via-purple-600 to-indigo-600 p-[1px] shadow-lg shadow-rose-500/20 group-hover:shadow-rose-500/40 transition-all duration-300">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#090b10]">
              <Flame className="h-5 w-5 text-rose-500 group-hover:scale-110 group-hover:text-rose-400 transition-all" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-white group-hover:text-rose-400 transition-colors">
                SYED HAMZA HASAN
              </span>
              <span className="rounded bg-rose-500/20 px-1.5 py-0.2 text-[10px] font-bold text-rose-400 uppercase tracking-widest border border-rose-500/30">
                VAULT
              </span>
            </div>
            <span className="text-xs text-slate-400 font-mono tracking-tight block">
              Premium Gaming Station
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-slate-800/90 text-rose-400 shadow-inner border border-rose-500/40"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-rose-400" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* PKR Currency & Region Badge */}
        <div className="hidden md:flex items-center gap-2.5 pl-4 border-l border-slate-800">
          <div className="flex items-center gap-2 rounded-full bg-emerald-950/40 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30 shadow-sm shadow-emerald-500/10">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PKR (₨) Storefront</span>
          </div>
        </div>
      </div>
    </header>
  );
}
