"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_LINKS = [
  { href: "/#why", label: "Why StrategicWave" },
  { href: "/#platform", label: "Platform" },
  { href: "/#how", label: "How it works" },
  { href: "/#console", label: "Business console" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sw-nav${scrolled ? " scrolled" : ""}`}
      role="banner"
    >
      <BrandLogo href="/#top" tone="dark" />

      <nav className="sw-nav-links" aria-label="Primary navigation">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="sw-nav-actions">
        <Link href="/login" className="sw-nav-signin">
          Sign in
        </Link>
        <Link href="/contact" className="sw-nav-cta">
          Get early access ↗
        </Link>
        <button
          type="button"
          className="sw-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="sw-mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" aria-hidden="true" />
              Menu
            </>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="sw-mobile-menu"
          className="fixed inset-x-0 top-[76px] z-50 border-b border-white/15 bg-[#10231c] px-6 py-6 shadow-2xl md:px-10"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-4"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="font-display text-lg font-medium text-[#fffef8] transition hover:text-[#d8ff63]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-white/15 pt-4">
              <Link
                href="/login"
                onClick={closeMenu}
                className="inline-flex items-center justify-between rounded border border-white/20 px-4 py-3 text-sm font-medium text-[#fffef8]"
              >
                <span>Business Sign In</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="inline-flex items-center justify-between rounded bg-[#d8ff63] px-4 py-3 text-sm font-semibold text-[#0b1713]"
              >
                <span>Get early access</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
