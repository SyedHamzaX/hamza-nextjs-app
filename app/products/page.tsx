import { Flame, Check, ShoppingCart, Trophy } from "lucide-react";

interface GameProduct {
  id: string;
  title: string;
  publisher: string;
  genre: string;
  pricePKR: number;
  formattedPrice: string;
  originalPricePKR?: string;
  rating: number;
  platforms: string[];
  edition: string;
  status: "Pre-Order" | "Instant Delivery" | "Free + Bundle";
  accentColor: string;
  borderGlow: string;
  tagColor: string;
  description: string;
  features: string[];
}

const GAMES: GameProduct[] = [
  {
    id: "gta-6",
    title: "Grand Theft Auto VI",
    publisher: "Rockstar Games",
    genre: "Open World / Crime Action",
    pricePKR: 19500,
    formattedPrice: "₨ 19,500",
    rating: 5.0,
    platforms: ["PS5", "Xbox Series X/S"],
    edition: "Vice City Special Edition",
    status: "Pre-Order",
    accentColor: "from-pink-600 via-rose-600 to-purple-600",
    borderGlow: "hover:border-pink-500/80 hover:shadow-2xl hover:shadow-pink-500/20",
    tagColor: "bg-pink-500/20 text-pink-300 border-pink-500/40",
    description: "Welcome back to Leonida & Vice City. The most anticipated open-world blockbuster of the decade featuring Lucia & Jason.",
    features: ["Day-1 Digital Delivery", "Next-Gen Physics", "Leonida Map Expansion"],
  },
  {
    id: "bo2",
    title: "Call of Duty: Black Ops II",
    publisher: "Treyarch / Activision",
    genre: "Tactical Military FPS",
    pricePKR: 6800,
    formattedPrice: "₨ 6,800",
    originalPricePKR: "₨ 8,500",
    rating: 4.9,
    platforms: ["PC", "Xbox", "PlayStation"],
    edition: "Hardened Vault Edition",
    status: "Instant Delivery",
    accentColor: "from-amber-600 via-orange-600 to-red-600",
    borderGlow: "hover:border-orange-500/80 hover:shadow-2xl hover:shadow-orange-500/20",
    tagColor: "bg-orange-500/20 text-orange-300 border-orange-500/40",
    description: "The crown jewel of competitive multiplayer and legendary Zombies. Experience the Cold War & 2025 dual-timeline campaign.",
    features: ["All DLC Zombies Maps", "Prestige Master Unlock", "Global Dedicated Servers"],
  },
  {
    id: "valorant",
    title: "Valorant: Champions Elite Pack",
    publisher: "Riot Games",
    genre: "5v5 Character Tactical FPS",
    pricePKR: 9200,
    formattedPrice: "₨ 9,200",
    rating: 4.9,
    platforms: ["PC", "Console"],
    edition: "11,500 VP + Champions Karambit",
    status: "Instant Delivery",
    accentColor: "from-red-600 via-rose-600 to-slate-900",
    borderGlow: "hover:border-red-500/80 hover:shadow-2xl hover:shadow-red-500/20",
    tagColor: "bg-red-500/20 text-red-300 border-red-500/40",
    description: "Precision gunplay meets tactical agent abilities. Instant Pakistani region code for Riot Radianite & Champions Bundle.",
    features: ["Instant VP Redeem Code", "Exclusive Knife Skin", "Regional Pakistani Server Ping"],
  },
  {
    id: "rob-run",
    title: "Rob Run: Neon Heist",
    publisher: "Velocity Studios",
    genre: "High-Octane Endless Runner",
    pricePKR: 2400,
    formattedPrice: "₨ 2,400",
    originalPricePKR: "₨ 3,200",
    rating: 4.8,
    platforms: ["PC", "Mobile", "Console"],
    edition: "Deluxe Runner Pass",
    status: "Instant Delivery",
    accentColor: "from-emerald-500 via-teal-600 to-cyan-600",
    borderGlow: "hover:border-emerald-500/80 hover:shadow-2xl hover:shadow-emerald-500/20",
    tagColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    description: "Sprint, slide, and wall-run across cyber skyscrapers while escaping elite security forces in an adrenaline-packed parkour rush.",
    features: ["Infinite Procedural Tracks", "Custom Neon Suits", "Competitive Leaderboards"],
  },
  {
    id: "cyberpunk",
    title: "Cyberpunk 2077: Phantom Liberty",
    publisher: "CD PROJEKT RED",
    genre: "Sci-Fi Cyberpunk RPG",
    pricePKR: 11900,
    formattedPrice: "₨ 11,900",
    rating: 4.9,
    platforms: ["PC", "PS5", "Xbox Series X"],
    edition: "Complete Night City Bundle",
    status: "Instant Delivery",
    accentColor: "from-yellow-500 via-amber-500 to-cyan-600",
    borderGlow: "hover:border-yellow-500/80 hover:shadow-2xl hover:shadow-yellow-500/20",
    tagColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
    description: "Step into Dogtown as cyber-enhanced mercenary V on a spy-thriller mission of survival alongside Solomon Reed.",
    features: ["Full Overhaul 2.0 Included", "Ray Tracing Overdrive", "Dogtown Expansion Pack"],
  },
  {
    id: "elden-ring",
    title: "Elden Ring: Shadow of the Erdtree",
    publisher: "FromSoftware",
    genre: "Dark Fantasy Action RPG",
    pricePKR: 13500,
    formattedPrice: "₨ 13,500",
    rating: 5.0,
    platforms: ["PC", "PlayStation", "Xbox"],
    edition: "Erdtree Master Edition",
    status: "Instant Delivery",
    accentColor: "from-amber-600 via-yellow-700 to-stone-900",
    borderGlow: "hover:border-amber-500/80 hover:shadow-2xl hover:shadow-amber-500/20",
    tagColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    description: "Guided by Empyrean Miquella, travel to the Realm of Shadow. Winner of hundreds of Game of the Year accolades.",
    features: ["Massive Shadow Realm Map", "New Weapon Classes", "Epic Boss Encounters"],
  },
];

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen bg-[#080a0f] py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-rose-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-800/80 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-400 border border-rose-500/20 mb-3">
              <Flame className="h-3.5 w-3.5 text-rose-500" />
              Verified Digital Game Keys (Pakistan Region)
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Featured Game Catalog
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Curated by <strong className="text-slate-200">Syed Hamza Hasan</strong>. All prices in Pakistani Rupees (PKR) with guaranteed instant digital redemption.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2.5 text-xs font-semibold text-emerald-400 shadow-sm flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Prices in PKR (₨)
            </span>
          </div>
        </div>

        {/* Game Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <div
              key={game.id}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-6 backdrop-blur-xl transition-all duration-300 ${game.borderGlow}`}
            >
              {/* Header Gradient Splash */}
              <div
                className={`absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${game.accentColor} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`}
              />

              <div>
                {/* Top badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold border ${game.tagColor}`}>
                    {game.edition}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      game.status === "Pre-Order"
                        ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    }`}
                  >
                    {game.status}
                  </span>
                </div>

                {/* Platforms */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {game.platforms.map((p) => (
                    <span
                      key={p}
                      className="rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-300 border border-slate-800"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                {/* Title and Publisher */}
                <h2 className="mt-3 text-2xl font-black text-white group-hover:text-rose-400 transition-colors">
                  {game.title}
                </h2>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mt-0.5">
                  {game.publisher} • {game.genre}
                </span>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {game.description}
                </p>

                {/* Features checklist */}
                <div className="mt-5 space-y-1.5 border-t border-slate-900 pt-4">
                  {game.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase block tracking-wider">
                      Price in PKR
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-white tracking-tight">
                        {game.formattedPrice}
                      </span>
                      {game.originalPricePKR && (
                        <span className="text-xs text-slate-500 line-through">
                          {game.originalPricePKR}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 text-xs font-bold text-amber-400 border border-amber-500/20">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{game.rating}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 py-3 text-xs font-bold text-white shadow-lg shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {game.status === "Pre-Order" ? "Pre-Order Now (PKR)" : "Get Instant Key"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
