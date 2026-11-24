import Link from "next/link";
import { Flame, Gamepad2, ArrowRight, Trophy, ShoppingCart } from "lucide-react";

export default function HomePage() {
  const spotlightGames = [
    {
      title: "Grand Theft Auto VI",
      publisher: "Rockstar Games",
      tag: "Pre-Order Available",
      price: "₨ 19,500",
      theme: "from-pink-500 via-rose-600 to-purple-600",
      badgeColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
      accentBorder: "border-pink-500/40 hover:border-pink-400 hover:shadow-pink-500/30",
      desc: "Leonida awaits. Lucia and Jason in the most anticipated crime epic in gaming history.",
      platforms: "PS5 • Xbox Series X/S",
    },
    {
      title: "Call of Duty: Black Ops II",
      publisher: "Treyarch Classic",
      tag: "Hardened Edition",
      price: "₨ 6,800",
      theme: "from-orange-500 via-amber-600 to-red-600",
      badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
      accentBorder: "border-orange-500/40 hover:border-orange-400 hover:shadow-orange-500/30",
      desc: "Dual-timeline Cold War campaign, iconic Zombies survival, and legendary competitive multiplayer.",
      platforms: "PC • Xbox • PlayStation",
    },
    {
      title: "Valorant: Champions Elite",
      publisher: "Riot Games",
      tag: "Instant VP Key",
      price: "₨ 9,200",
      theme: "from-red-600 via-rose-600 to-slate-900",
      badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
      accentBorder: "border-red-500/40 hover:border-red-400 hover:shadow-red-500/30",
      desc: "Precision 5v5 tactical shooter. Instant Pakistani region key for 11,500 VP and Champions Blade.",
      platforms: "PC • Console",
    },
    {
      title: "Rob Run: Neon Heist",
      publisher: "Velocity Studios",
      tag: "Deluxe Runner Pass",
      price: "₨ 2,400",
      theme: "from-emerald-500 via-teal-600 to-cyan-600",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      accentBorder: "border-emerald-500/40 hover:border-emerald-400 hover:shadow-emerald-500/30",
      desc: "High-voltage endless parkour heist through procedurally generated cyber megastructures.",
      platforms: "PC • Mobile • Console",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#080a0f] overflow-hidden">
      {/* Dynamic Ambient Color Mesh */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-to-r from-rose-600/15 via-purple-600/15 to-emerald-600/15 blur-[140px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold text-rose-300 shadow-sm shadow-rose-500/20 mb-8">
            <Flame className="h-4 w-4 text-rose-400 animate-pulse" />
            <span>Pakistan’s Premier Digital Gaming Vault</span>
            <span className="text-slate-500">•</span>
            <span className="text-emerald-400 font-mono">100% PKR Pricing (₨)</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl text-white uppercase leading-[1.08]">
            Play Without Limits. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-400 to-amber-400">
              Syed Hamza Hasan&apos;s
            </span>{" "}
            Vault
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium">
            Lock in your pre-orders for <strong className="text-pink-400 font-semibold">Grand Theft Auto VI</strong>, dominate with <strong className="text-orange-400 font-semibold">Black Ops 2</strong>, rank up in <strong className="text-red-400 font-semibold">Valorant</strong>, and sprint through <strong className="text-emerald-400 font-semibold">Rob Run</strong>. Authentic keys with direct Pakistani payment gateways.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-105 active:scale-95 transition-all"
            >
              <Gamepad2 className="h-5 w-5" />
              Explore All Games (PKR)
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-7 py-4 text-sm font-bold text-slate-200 shadow-lg hover:border-slate-500 hover:bg-slate-800 transition-all hover:scale-105"
            >
              <Trophy className="h-4 w-4 text-amber-400" />
              Command Center
            </Link>
          </div>

          {/* Region Perks Banner */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-3xl mx-auto">
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-center">
              <span className="text-xs font-bold text-emerald-400 block font-mono">₨ PKR Localized</span>
              <span className="text-[11px] text-slate-400">No Forex Charges</span>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-center">
              <span className="text-xs font-bold text-cyan-400 block">Instant Codes</span>
              <span className="text-[11px] text-slate-400">Under 60 Seconds</span>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-center">
              <span className="text-xs font-bold text-pink-400 block">GTA VI Day 1</span>
              <span className="text-[11px] text-slate-400">Guaranteed Pre-Order</span>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-center">
              <span className="text-xs font-bold text-amber-400 block">Official Publishers</span>
              <span className="text-[11px] text-slate-400">Rockstar, Riot & Treyarch</span>
            </div>
          </div>
        </div>

        {/* Featured 4 Flagship Titles Spotlight */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                Flagship Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Featured Blockbusters
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs sm:text-sm font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 group"
            >
              View Full Store <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {spotlightGames.map((game) => (
              <div
                key={game.title}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-slate-950/70 p-6 backdrop-blur-xl transition-all duration-300 ${game.accentBorder}`}
              >
                {/* Visual Ambient Glow */}
                <div
                  className={`absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br ${game.theme} opacity-25 blur-xl group-hover:opacity-50 transition-opacity`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold border ${game.badgeColor}`}>
                      {game.tag}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{game.platforms}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-white group-hover:text-rose-400 transition-colors">
                    {game.title}
                  </h3>
                  <span className="text-xs font-semibold text-slate-400 block mt-0.5">
                    {game.publisher}
                  </span>

                  <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                    {game.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Price</span>
                    <span className="text-xl font-black text-white">{game.price}</span>
                  </div>

                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-600 transition-colors"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    Buy
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Game Universes Quick Nav */}
        <div className="mt-20 rounded-3xl border border-slate-800/80 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-950/90 p-8 sm:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-black text-white">
              Explore Every Dimension of Gaming
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Browse tailored genre hubs curated by Syed Hamza Hasan: tactical shooters, massive open worlds, and reflex runners.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/categories"
                className="rounded-xl border border-orange-500/30 bg-orange-950/30 px-4 py-2 text-xs font-bold text-orange-400 hover:border-orange-500 transition-colors"
              >
                Tactical FPS (BO2 & Valorant)
              </Link>
              <Link
                href="/categories"
                className="rounded-xl border border-pink-500/30 bg-pink-950/30 px-4 py-2 text-xs font-bold text-pink-400 hover:border-pink-500 transition-colors"
              >
                Open World (GTA VI)
              </Link>
              <Link
                href="/categories"
                className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-2 text-xs font-bold text-emerald-400 hover:border-emerald-500 transition-colors"
              >
                Speed Runners (Rob Run)
              </Link>
              <Link
                href="/categories"
                className="rounded-xl border border-amber-500/30 bg-amber-950/30 px-4 py-2 text-xs font-bold text-amber-400 hover:border-amber-500 transition-colors"
              >
                Dark Fantasy RPGs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
