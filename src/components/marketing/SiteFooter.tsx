import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/15 bg-[#0b1713] px-[var(--pad)] py-12 text-[#a5b6aa]">
      <div className="sw-container">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-3">
            <BrandLogo href="/#top" tone="dark" />
            <p className="text-xs leading-relaxed text-[#8da396]">
              Digital loyalty and customer-retention platform for independent
              businesses. Make every visit matter.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.1em]">
            <Link href="/#why" className="hover:text-[#d8ff63]">
              Why StrategicWave
            </Link>
            <Link href="/features" className="hover:text-[#d8ff63]">
              Platform
            </Link>
            <Link href="/#how" className="hover:text-[#d8ff63]">
              How it works
            </Link>
            <Link href="/#console" className="hover:text-[#d8ff63]">
              Console
            </Link>
            <Link href="/#faq" className="hover:text-[#d8ff63]">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-[#d8ff63]">
              Contact
            </Link>
            <Link href="/login" className="hover:text-[#d8ff63]">
              Sign in
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#83968a] sm:flex-row sm:items-center">
          <span>
            © {year} StrategicWave · By Halfwave Platforms
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:strategiccwave@gmail.com"
              className="hover:text-[#d8ff63]"
            >
              strategiccwave@gmail.com
            </a>
            <a href="#top" className="hover:text-[#d8ff63]">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
