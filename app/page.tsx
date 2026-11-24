import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Tags, ArrowRight, CheckCircle2, Layers, Cpu, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            Next.js App Router Showcase
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-zinc-900 dark:text-zinc-50">
            Welcome to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Syed Hamza Hasan&apos;s
            </span>{" "}
            Platform
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
            A production-ready full-stack foundation built with Next.js App Router, React 19, TypeScript, and Tailwind CSS.
            Explore the management dashboard, live products inventory, and structured categories below.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all hover:scale-[1.02]"
            >
              <LayoutDashboard className="h-4 w-4" />
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="h-4 w-4" />
              Browse Products
            </Link>
          </div>
        </div>

        {/* Feature Navigation Cards */}
        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {/* Dashboard Card */}
          <Link
            href="/dashboard"
            className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition-all hover:border-blue-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500/50"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Dashboard
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Monitor business KPIs, recent activities, real-time analytics, and operational metrics.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
              Explore dashboard <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          {/* Products Card */}
          <Link
            href="/products"
            className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition-all hover:border-indigo-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/50"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Products
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Comprehensive inventory catalog with live prices, categories, stock levels, and ratings.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
              View catalog <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          {/* Categories Card */}
          <Link
            href="/categories"
            className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/50"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <Tags className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Categories
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Curated department classification with item counters, visual tags, and structured hierarchies.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
              Browse categories <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>

        {/* Next.js Core Features Overview */}
        <div className="mt-20 rounded-3xl border border-zinc-200 bg-zinc-100/60 p-8 sm:p-12 dark:border-zinc-800 dark:bg-zinc-900/40">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 text-center">
            Built on Next.js App Router Architecture
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 text-center max-w-xl mx-auto">
            Utilizing the modern Next.js ecosystem for speed, type safety, and seamless developer experience.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">React Server Components</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Zero client-side JavaScript overhead for static and data pages.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Nested Layouts & Streaming</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Persistent UI state with instant page transitions and Suspense boundaries.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Type-Safe Routing</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Full TypeScript type validation across pages, props, and server actions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
