import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string | number;
  helper: string;
  icon: LucideIcon;
  isSample?: boolean;
};

export function StatCard({
  label,
  value,
  helper,
  icon: Icon,
  isSample = false,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5d6f63]">
          {label}
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e5f4df] text-[#2e6b43]">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <strong className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
          {value}
        </strong>
        {isSample && (
          <span className="rounded bg-[#f2f2e9] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#5d6f63]">
            Sample
          </span>
        )}
      </div>
      <p className="mt-1.5 text-xs text-[#47705a]">{helper}</p>
    </div>
  );
}
