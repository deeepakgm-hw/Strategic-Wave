"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function MarketingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const progress = document.getElementById("progress");
    const handleScroll = () => {
      if (!progress) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="progress" id="progress" />
      <nav aria-label="Main">
        <Link href="/#top" className="logo" onClick={closeMenu}>
          <span className="logo-mark" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5.5 18.5L18.5 5.5" />
              <path d="M9.5 5.5H18.5V14.5" />
            </svg>
          </span>
          <span>
            strategicwave<small>BY HALFWAVE PLATFORMS</small>
          </span>
        </Link>

        <div className={`navlinks${menuOpen ? " open" : ""}`} id="navlinks">
          <Link href="/#why" onClick={closeMenu}>
            Why StrategicWave
          </Link>
          <Link href="/features" onClick={closeMenu}>
            Platform
          </Link>
          <Link href="/#how" onClick={closeMenu}>
            How it works
          </Link>
          <Link href="/#wallet" onClick={closeMenu}>
            Wallet experience
          </Link>
          {menuOpen && (
            <>
              <Link href="/login" onClick={closeMenu}>
                Business Login
              </Link>
              <Link href="/register" onClick={closeMenu}>
                Create Account ↗
              </Link>
            </>
          )}
        </div>

        <div className="navright">
          <Link className="nav-login" href="/login">
            Sign in
          </Link>
          <Link className="nav-cta" href="/register">
            Start free ↗
          </Link>
          <button
            type="button"
            className="menu"
            id="menu"
            aria-expanded={menuOpen}
            aria-controls="navlinks"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "CLOSE −" : "MENU +"}
          </button>
        </div>
      </nav>
    </>
  );
}
