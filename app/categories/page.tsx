import Link from "next/link";
import { Crosshair, Compass, Zap, Flame, Cpu, Trophy, ArrowRight } from "lucide-react";

interface GenreCategory {
  id: string;
  name: string;
  tagline: string;
  featuredTitles: string[];
  keyColor: string;
  gradient: string;
  glow: string;
  icon: typeof Crosshair;
  itemCount: number;
}

const GENRES: GenreCategory[] = [
  {
    id: "tactical-fps",
    name: "Tactical FPS & Shooters",
    tagline: "High-precision flick shots, military strategies, and round-based bomb defusals.",
    featuredTitles: ["Call of Duty: Black Ops II", "Valorant", "Counter-Strike 2"],
    keyColor: "text-orange-400 border-orange-500/30 bg-orange-950/30",
    gradient: "from-orange-500 via-amber-600 to-red-600",
    glow: "hover:border-orange-500/70 hover:shadow-orange-500/20",
    icon: Crosshair,
    itemCount: 42,
  },
  {
    id: "open-world",
    name: "Open World & Crime Epics",
    tagline: "Expansive living cities, high-speed getaways, and freedom in limitless sandboxes.",
    featuredTitles: ["Grand Theft Auto VI", "Red Dead Redemption 2", "GTA V Online"],
    keyColor: "text-pink-400 border-pink-500/30 bg-pink-950/30",
    gradient: "from-pink-500 via-rose-600 to-purple-600",
    glow: "hover:border-pink-500/70 hover:shadow-pink-500/20",
    icon: Compass,
    itemCount: 28,
  },
  {
    id: "runners-arcade",
    name: "Runners & High-Speed Arcade",
    tagline: "Adrenaline parkour, split-second reflexes, and endless neon rooftops.",
    featuredTitles: ["Rob Run: Neon Heist", "Ghostrunner 2", "Subway Cyber Surfers"],
    keyColor: "text-emerald-400 border-emerald-500/30 bg-emerald-950/30",
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
    glow: "hover:border-emerald-500/70 hover:shadow-emerald-500/20",
    icon: Zap,
    itemCount: 19,
  },
  {
    id: "dark-fantasy-rpg",
    name: "Dark Fantasy & Soulslike",
    tagline: "Grueling boss encounters, deep lore, and haunting kingdoms of tarnished souls.",
    featuredTitles: ["Elden Ring", "Dark Souls III", "Bloodborne Remaster"],
    keyColor: "text-amber-400 border-amber-500/30 bg-amber-950/30",
    gradient: "from-amber-500 via-yellow-600 to-stone-800",
    glow: "hover:border-amber-500/70 hover:shadow-amber-500/20",
    icon: Flame,
    itemCount: 35,
  },
  {
    id: "cyberpunk-scifi",
    name: "Cyberpunk & Sci-Fi Worlds",
    tagline: "Dystopian mega-corporations, cyberware upgrades, and neon-drenched skylines.",
    featuredTitles: ["Cyberpunk 2077", "Deus Ex", "The Ascent"],
    keyColor: "text-yellow-400 border-yellow-500/30 bg-yellow-950/30",
    gradient: "from-yellow-400 via-amber-500 to-cyan-500",
    glow: "hover:border-yellow-500/70 hover:shadow-yellow-500/20",
    icon: Cpu,
    itemCount: 23,
  },
  {
    id: "esports-competitive",
    name: "Battle Royale & Esports",
    tagline: "Climb the global ranked ladders, enter tournaments, and claim seasonal glory.",
    featuredTitles: ["Apex Legends", "Call of Duty: Warzone", "Rocket League"],
    keyColor: "text-cyan-400 border-cyan-500/30 bg-cyan-950/30",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    glow: "hover:border-cyan-500/70 hover:shadow-cyan-500/20",
    icon: Trophy,
    itemCount: 31,
  },
];

export default function CategoriesPage() {
  return (
    <div className="relative min-h-screen bg-[#080a0f] py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Ambience */}
      <div className="absolute top-10 right-1/4 h-80 w-80 rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 h-80 w-80 rounded-full bg-rose-600/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-800/80 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-400 border border-indigo-500/20 mb-3">
              <Compass className="h-3.5 w-3.5 text-indigo-400" />
              Genre Classifications & Universes
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Gaming Genres
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Explore curated universes organized by <strong className="text-slate-200">Syed Hamza Hasan</strong>. Dive into tactical shooters, Vice City sandboxes, or neon parkour runners.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300">
              6 Core Game Universes
            </span>
          </div>
        </div>

        {/* Genres Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GENRES.map((genre) => {
            const Icon = genre.icon;
            return (
              <div
                key={genre.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-7 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl ${genre.glow}`}
              >
                {/* Background glow orb */}
                <div
                  className={`absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br ${genre.gradient} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${genre.keyColor} group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-mono font-semibold text-slate-400 border border-slate-800">
                      {genre.itemCount} Games
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-black text-white group-hover:text-rose-400 transition-colors">
                    {genre.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {genre.tagline}
                  </p>

                  {/* Top titles preview */}
                  <div className="mt-5 border-t border-slate-900 pt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Iconic Titles
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {genre.featuredTitles.map((title) => (
                        <span
                          key={title}
                          className="rounded-md bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium text-slate-300 border border-slate-800"
                        >
                          {title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-800/80">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors group-hover:translate-x-1 duration-200"
                  >
                    <span>Browse {genre.name} Games</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
