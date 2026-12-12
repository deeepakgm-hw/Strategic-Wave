"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Gift,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  ReceiptText,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

type DashboardShellProps = {
  businessName: string;
  businessCategory: string;
  userName: string;
  userRole: string;
  children: React.ReactNode;
};

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/programmes", label: "Loyalty Programmes", icon: Sparkles },
  { href: "/dashboard/rewards", label: "Rewards", icon: Gift },
  { href: "/dashboard/transactions", label: "Transactions", icon: ReceiptText },
  { href: "/dashboard/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

const CATEGORY_LABELS: Record<string, string> = {
  CAFE_COFFEE_SHOP: "Café / Coffee Shop",
  BAKERY_PATISSERIE: "Bakery / Patisserie",
  RESTAURANT_BISTRO: "Restaurant / Bistro",
  RETAIL_BOUTIQUE: "Retail / Boutique",
  SALON_WELLNESS: "Salon / Wellness",
  OTHER_LOCAL_BUSINESS: "Local Business",
};

export function DashboardShell({
  businessName,
  businessCategory,
  userName,
  userRole,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#10231c] text-[#fffef8]">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <BrandLogo href="/dashboard" tone="dark" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-[#a5b6aa] hover:bg-[#183329] hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#92a89a]">
            Active Workspace
          </p>
          <p className="mt-1 truncate font-display text-base font-semibold tracking-[-0.02em] text-[#fffef8]">
            {businessName}
          </p>
          <span className="mt-1.5 inline-block rounded bg-[#183329] px-2 py-0.5 font-mono text-[10px] text-[#b9f7cf]">
            {CATEGORY_LABELS[businessCategory] ?? businessCategory}
          </span>
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-1 px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#183329] text-[#d8ff63]"
                    : "text-[#c1cec4] hover:bg-[#183329]/60 hover:text-[#fffef8]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center justify-between px-1">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#fffef8]">
              {userName}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#92a89a]">
              {userRole}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0b1713] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#c1cec4] transition hover:border-[#d8ff63] hover:text-[#d8ff63] disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" />
          {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f2f2e9] text-[#12231c] lg:grid lg:grid-cols-[260px_1fr]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#dce4d8] bg-[#fffef8]/95 px-4 py-3.5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-[#dce4d8] bg-[#f2f2e9] p-2 text-[#12231c] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#557864]">
                StrategicWave Business Console
              </p>
              <p className="font-display text-sm font-semibold text-[#12231c]">
                {businessName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-[#47705a] hover:text-[#12231c]"
            >
              Public site ↗
            </Link>
            <span className="rounded-md bg-[#dff3d9] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2e6b43]">
              Tenant Isolated
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
