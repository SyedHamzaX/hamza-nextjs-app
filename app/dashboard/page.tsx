import { BarChart3, TrendingUp, Sparkles, Key, CheckCircle, CreditCard, Activity } from "lucide-react";

export default function DashboardPage() {
  const metrics = [
    {
      title: "Gross Vault Sales",
      value: "₨ 14,850,000",
      change: "+28.4%",
      subtext: "PKR Revenue this month",
      icon: TrendingUp,
      color: "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
    },
    {
      title: "Pre-Orders (GTA VI)",
      value: "1,420 Keys",
      change: "+52.1%",
      subtext: "Day-1 Leonida deliveries",
      icon: Sparkles,
      color: "text-pink-400 bg-pink-950/40 border-pink-500/30",
    },
    {
      title: "Instant Keys Delivered",
      value: "6,845 Units",
      change: "+19.5%",
      subtext: "BO2, Valorant & Rob Run",
      icon: Key,
      color: "text-amber-400 bg-amber-950/40 border-amber-500/30",
    },
    {
      title: "CDN Server Latency",
      value: "9ms Latency",
      change: "99.98%",
      subtext: "Karachi & Lahore edge nodes",
      icon: Activity,
      color: "text-cyan-400 bg-cyan-950/40 border-cyan-500/30",
    },
  ];

  const recentOrders = [
    {
      id: "KEY-PK-9821",
      customer: "Hamza Tariq",
      city: "Karachi",
      game: "Grand Theft Auto VI",
      edition: "Vice City Special Edition",
      payment: "Nayapay",
      amount: "₨ 19,500",
      status: "Pre-Order Reserved",
      statusColor: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    },
    {
      id: "KEY-PK-9822",
      customer: "Daniyal Ahmed",
      city: "Lahore",
      game: "Call of Duty: Black Ops II",
      edition: "Hardened Vault Edition",
      payment: "Sadapay",
      amount: "₨ 6,800",
      status: "Key Dispatched",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      id: "KEY-PK-9823",
      customer: "Zainab Malik",
      city: "Islamabad",
      game: "Valorant: Champions Elite",
      edition: "11,500 VP + Karambit",
      payment: "JazzCash",
      amount: "₨ 9,200",
      status: "Key Dispatched",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      id: "KEY-PK-9824",
      customer: "Bilal Farooq",
      city: "Rawalpindi",
      game: "Rob Run: Neon Heist",
      edition: "Deluxe Runner Pass",
      payment: "EasyPaisa",
      amount: "₨ 2,400",
      status: "Key Dispatched",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      id: "KEY-PK-9825",
      customer: "Usman Raza",
      city: "Faisalabad",
      game: "Cyberpunk 2077: Phantom Liberty",
      edition: "Complete Night City Bundle",
      payment: "Bank Transfer",
      amount: "₨ 11,900",
      status: "Key Dispatched",
      statusColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#080a0f] py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Ambience */}
      <div className="absolute top-10 left-1/3 h-96 w-96 rounded-full bg-emerald-600/10 blur-[130px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-slate-800/80 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/20 mb-3">
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              Live Operations & Key Dispatch Telemetry
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Command Center
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Operator: <strong className="text-slate-200">Syed Hamza Hasan</strong>. Real-time Pakistani gamer metrics, pre-order reserves, and digital fulfillment logs in PKR (₨).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              Live Gateway Active
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 p-6 backdrop-blur-xl transition-all hover:border-slate-700 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {m.title}
                  </span>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${m.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">{m.subtext}</span>
                    <span className="font-bold text-emerald-400">{m.change}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Digital Orders Table */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/70 shadow-2xl backdrop-blur-xl">
          <div className="border-b border-slate-800/80 px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Recent Key Deliveries & Pre-Orders</span>
                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs text-rose-300 border border-rose-500/30">
                  Live Feed
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Pakistan region orders processed through localized gateways (JazzCash, Sadapay, Nayapay).
              </p>
            </div>
            <span className="text-xs font-semibold text-rose-400 hover:text-rose-300 cursor-pointer">
              Download Audit Report →
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/60 text-xs uppercase text-slate-400 border-b border-slate-800/80">
                <tr>
                  <th className="px-6 py-3.5 font-bold">Key Order ID</th>
                  <th className="px-6 py-3.5 font-bold">Customer</th>
                  <th className="px-6 py-3.5 font-bold">Game Title</th>
                  <th className="px-6 py-3.5 font-bold">Payment Method</th>
                  <th className="px-6 py-3.5 font-bold">Amount (PKR)</th>
                  <th className="px-6 py-3.5 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-bold text-rose-400">
                      {order.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{order.customer}</div>
                      <div className="text-[11px] text-slate-500">{order.city}, Pakistan</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-200">{order.game}</div>
                      <div className="text-[11px] text-slate-400">{order.edition}</div>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold text-slate-300">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2 py-1 border border-slate-800">
                        <CreditCard className="h-3 w-3 text-slate-400" />
                        {order.payment}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-white text-base">
                      {order.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${order.statusColor}`}>
                        {order.status === "Key Dispatched" ? (
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 text-pink-400" />
                        )}
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
