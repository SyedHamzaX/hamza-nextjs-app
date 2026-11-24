import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, Clock, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$48,250.00",
      change: "+14.2%",
      trend: "up",
      icon: DollarSign,
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400",
    },
    {
      title: "Active Orders",
      value: "142",
      change: "+8.1%",
      trend: "up",
      icon: ShoppingBag,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400",
    },
    {
      title: "Total Customers",
      value: "1,894",
      change: "+18.7%",
      trend: "up",
      icon: Users,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-400",
    },
    {
      title: "Fulfillment Rate",
      value: "99.2%",
      change: "+2.4%",
      trend: "up",
      icon: TrendingUp,
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400",
    },
  ];

  const recentOrders = [
    { id: "ORD-9401", customer: "Sophia Taylor", product: "Wireless Noise-Canceling Headphones", amount: "$249.00", status: "Delivered" },
    { id: "ORD-9402", customer: "Marcus Vance", product: "Ultra-Wide Gaming Monitor 34\"", amount: "$699.99", status: "Processing" },
    { id: "ORD-9403", customer: "Amina Khan", product: "Ergonomic Mechanical Keyboard", amount: "$159.50", status: "Shipped" },
    { id: "ORD-9404", customer: "David Chen", product: "USB-C Multiport Dock Pro", amount: "$89.00", status: "Delivered" },
    { id: "ORD-9405", customer: "Elena Rostova", product: "4K HDR Streaming Webcam", amount: "$129.99", status: "Processing" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Executive Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back, <strong className="font-semibold text-zinc-800 dark:text-zinc-200">Syed Hamza Hasan</strong>. Here is your store overview and live operational performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-500 flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            Last synced: Just now
          </span>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  {m.title}
                </span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${m.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{m.value}</div>
                <div className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {m.change}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="mt-10 rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Recent Orders
          </h2>
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer">
            View all orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50/75 text-xs uppercase text-zinc-500 dark:bg-zinc-950/50 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-3 font-semibold">Order ID</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Product</th>
                <th className="px-6 py-3 font-semibold">Amount</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-zinc-800 dark:text-zinc-200">{order.customer}</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{order.product}</td>
                  <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100">{order.amount}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        order.status === "Delivered"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
                          : order.status === "Shipped"
                          ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400"
                      }`}
                    >
                      {order.status === "Delivered" && <CheckCircle className="h-3 w-3" />}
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
  );
}
