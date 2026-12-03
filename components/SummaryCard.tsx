import { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  tone?: "blue" | "emerald" | "amber" | "rose";
}

const TONE_STYLES = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const VALUE_STYLES = {
  blue: "text-white",
  emerald: "text-emerald-400",
  amber: "text-amber-400",
  rose: "text-rose-400",
};

export function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = "blue",
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#121722] p-5 shadow-sm transition-colors hover:border-slate-700">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg border ${TONE_STYLES[tone]}`}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>

      <div className="mt-4">
        <div className={`text-2xl sm:text-3xl font-bold tracking-tight ${VALUE_STYLES[tone]}`}>
          {value}
        </div>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}
