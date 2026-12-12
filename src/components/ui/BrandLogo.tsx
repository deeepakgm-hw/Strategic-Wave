import Link from "next/link";

type BrandLogoProps = {
  href?: string;
  tone?: "dark" | "light";
  compact?: boolean;
};

export function BrandLogo({
  href = "/",
  tone = "dark",
  compact = false,
}: BrandLogoProps) {
  const titleColor = tone === "dark" ? "text-[#fffef8]" : "text-[#12231c]";
  const subColor = tone === "dark" ? "text-[#92a89a]" : "text-[#557864]";

  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group">
      <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#d8ff63] text-[#0b1713] -rotate-8 transition-transform group-hover:rotate-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 rotate-8"
          aria-hidden="true"
        >
          <path d="M5.5 18.5L18.5 5.5" />
          <path d="M9.5 5.5H18.5V14.5" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[19px] font-bold tracking-[-0.06em] ${titleColor}`}
        >
          strategicwave
        </span>
        {!compact && (
          <span
            className={`mt-0.5 block font-mono text-[8px] uppercase tracking-[0.12em] ${subColor}`}
          >
            By Halfwave Platforms
          </span>
        )}
      </span>
    </Link>
  );
}
