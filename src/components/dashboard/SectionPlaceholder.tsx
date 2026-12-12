import type { LucideIcon } from "lucide-react";

type SectionPlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  moduleTag: string;
  capabilities: string[];
};

export function SectionPlaceholder({
  eyebrow,
  title,
  description,
  icon: Icon,
  moduleTag,
  capabilities,
}: SectionPlaceholderProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
          {title}
        </h1>
      </div>

      <div className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0b1713] text-[#d8ff63]">
              <Icon className="h-5 w-5" />
            </div>
            <div className="max-w-xl">
              <span className="inline-block rounded bg-[#dff3d9] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2e6b43]">
                {moduleTag} · Foundation Ready
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#12231c]">
                No live records yet
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5d6f63]">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[#e5ebe2] pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5d6f63]">
            Database &amp; Architecture Readiness
          </p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-center gap-2 rounded-lg bg-[#f2f2e9] px-3.5 py-2.5 text-xs text-[#12231c]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#2e6b43]" />
                {cap}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
