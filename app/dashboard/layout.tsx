"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Tags, Boxes } from "lucide-react";

const SIDEBAR_LINKS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/products", icon: Package },
  { label: "Categories", href: "/categories", icon: Tags },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-7xl flex-col lg:flex-row gap-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Dashboard Sidebar */}
      <aside className="w-full lg:w-60 shrink-0">
        <div className="rounded-xl border border-slate-800/90 bg-[#121722] p-4">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3.5 mb-3.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
              <Boxes className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Workspace</p>
              <p className="text-[11px] text-slate-400">Inventory Control</p>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/30"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
