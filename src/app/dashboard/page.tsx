import {
  Activity,
  Award,
  Coins,
  Gift,
  Info,
  ReceiptText,
  UserCheck,
  Users,
} from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/dashboard/StatCard";

const SAMPLE_ACTIVITY = [
  { day: "MON", visits: 32 },
  { day: "TUE", visits: 48 },
  { day: "WED", visits: 39 },
  { day: "THU", visits: 65 },
  { day: "FRI", visits: 58 },
  { day: "SAT", visits: 84 },
  { day: "SUN", visits: 76 },
];

const SAMPLE_TRANSACTIONS = [
  {
    id: "sample-1",
    customer: "Ananya R.",
    description: "Flat White & Croissant",
    amount: "₹420",
    points: "+42 pts",
    time: "10 mins ago",
  },
  {
    id: "sample-2",
    customer: "Rohan M.",
    description: "Iced Pour Over",
    amount: "₹280",
    points: "+28 pts",
    time: "34 mins ago",
  },
  {
    id: "sample-3",
    customer: "Meera K.",
    description: "Cold Brew + Bagel",
    amount: "₹510",
    points: "+51 pts",
    time: "1 hr ago",
  },
  {
    id: "sample-4",
    customer: "Vikram S.",
    description: "Espresso Tonic",
    amount: "₹260",
    points: "+26 pts",
    time: "2 hrs ago",
  },
];

const SAMPLE_REWARDS = [
  { title: "Free Artisanal Coffee", cost: "200 pts", redemptions: 142 },
  { title: "₹100 Off Next Order", cost: "150 pts", redemptions: 96 },
  { title: "Complimentary Pastry", cost: "120 pts", redemptions: 71 },
];

export default async function DashboardOverviewPage() {
  const user = await requireAuth();
  const membership = user.memberships.find(
    (m) => m.business.onboardingCompleted
  )!;
  const businessId = membership.businessId;
  const currency = membership.business.profile?.currency ?? "INR";

  const [
    totalCustomers,
    activeMembers,
    pointsAgg,
    rewardsRedeemed,
    recentTransactions,
    popularRewards,
  ] = await Promise.all([
    prisma.customer.count({ where: { businessId } }),
    prisma.membership.count({ where: { businessId, status: "ACTIVE" } }),
    prisma.pointsLedger.aggregate({
      where: { businessId, entryType: "EARN" },
      _sum: { pointsDelta: true },
    }),
    prisma.redemption.count({ where: { businessId } }),
    prisma.transaction.findMany({
      where: { businessId },
      orderBy: { occurredAt: "desc" },
      take: 4,
      include: {
        membership: {
          include: {
            customer: { select: { fullName: true } },
          },
        },
      },
    }),
    prisma.reward.findMany({
      where: { businessId, isActive: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: {
        _count: { select: { redemptions: true } },
      },
    }),
  ]);

  const pointsIssued = pointsAgg._sum.pointsDelta ?? 0;
  const isSampleMode =
    totalCustomers === 0 &&
    activeMembers === 0 &&
    pointsIssued === 0 &&
    rewardsRedeemed === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
            01 / Overview
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
            Good morning, {membership.business.name}.
          </h1>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#cad5c8] bg-[#fffef8] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#47705a]">
          Currency: {currency} · {membership.business.profile?.timezone ?? "Asia/Kolkata"}
        </span>
      </div>

      {isSampleMode && (
        <div className="flex items-start gap-3 rounded-xl border border-[#9cd5a6] bg-[#dff3d9] px-4 py-3.5 text-sm text-[#183329]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2e6b43]" />
          <div>
            <span className="font-semibold">Sample Data Preview:</span>{" "}
            Your database has 0 live customers and transactions so far. The
            metrics, activity chart, and lists below display clearly marked
            sample café data until live customer activity is recorded.
          </div>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Customers"
          value={isSampleMode ? "1,248" : totalCustomers.toLocaleString()}
          helper={
            isSampleMode
              ? "Sample preview · Café benchmark"
              : "Enrolled in your business"
          }
          icon={Users}
          isSample={isSampleMode}
        />
        <StatCard
          label="Active Members"
          value={isSampleMode ? "842" : activeMembers.toLocaleString()}
          helper={
            isSampleMode
              ? "Sample preview · 67% active rate"
              : "Active loyalty memberships"
          }
          icon={UserCheck}
          isSample={isSampleMode}
        />
        <StatCard
          label="Points Issued"
          value={isSampleMode ? "48,920" : pointsIssued.toLocaleString()}
          helper={
            isSampleMode
              ? "Sample preview · Auditable ledger"
              : "Total earned via PointsLedger"
          }
          icon={Coins}
          isSample={isSampleMode}
        />
        <StatCard
          label="Rewards Redeemed"
          value={isSampleMode ? "386" : rewardsRedeemed.toLocaleString()}
          helper={
            isSampleMode
              ? "Sample preview · Across all rewards"
              : "Completed redemptions"
          }
          icon={Gift}
          isSample={isSampleMode}
        />
      </div>

      {/* Activity + Popular Rewards */}
      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-[#12231c]">
                Customer Activity
              </h2>
              <p className="text-xs text-[#5d6f63]">
                Weekly repeat visits across your loyalty club
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded bg-[#f2f2e9] px-2 py-1 font-mono text-[10px] uppercase text-[#5d6f63]">
              <Activity className="h-3 w-3" />
              {isSampleMode ? "Sample" : "Live"}
            </span>
          </div>

          <div className="mt-6 flex h-44 items-end gap-3 border-b border-[#e5ebe2] pb-3">
            {SAMPLE_ACTIVITY.map((bar, idx) => (
              <div
                key={bar.day}
                className="flex flex-1 flex-col items-center justify-end gap-2 h-full"
              >
                <div
                  className={`w-full rounded-t-md transition-all ${
                    idx % 2 === 0 ? "bg-[#9cd5a6]" : "bg-[#b9ed8e]"
                  }`}
                  style={{ height: `${bar.visits}%` }}
                  title={`${bar.day}: ${bar.visits} visits (sample)`}
                />
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex justify-between font-mono text-[10px] text-[#78887b]">
            {SAMPLE_ACTIVITY.map((bar) => (
              <span key={bar.day} className="flex-1 text-center">
                {bar.day}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-[#12231c]">
                Popular Rewards
              </h2>
              <p className="text-xs text-[#5d6f63]">Top redeemed perks</p>
            </div>
            <Award className="h-4 w-4 text-[#2e6b43]" />
          </div>

          <div className="mt-4 divide-y divide-[#edf0e9]">
            {isSampleMode || popularRewards.length === 0
              ? SAMPLE_REWARDS.map((reward) => (
                  <div
                    key={reward.title}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#12231c]">
                        {reward.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#78887b]">
                        {reward.cost} · Sample
                      </p>
                    </div>
                    <span className="rounded bg-[#e5f4df] px-2 py-1 font-mono text-[10px] font-medium text-[#2e6b43]">
                      {reward.redemptions} uses
                    </span>
                  </div>
                ))
              : popularRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#12231c]">
                        {reward.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#78887b]">
                        {reward.pointsCost} pts
                      </p>
                    </div>
                    <span className="rounded bg-[#e5f4df] px-2 py-1 font-mono text-[10px] font-medium text-[#2e6b43]">
                      {reward._count.redemptions} uses
                    </span>
                  </div>
                ))}
          </div>
        </section>
      </div>

      {/* Recent Transactions */}
      <section className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#12231c]">
              Recent Transactions
            </h2>
            <p className="text-xs text-[#5d6f63]">
              Idempotent purchase &amp; points events
            </p>
          </div>
          <ReceiptText className="h-4 w-4 text-[#2e6b43]" />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e5ebe2] font-mono text-[10px] uppercase tracking-[0.08em] text-[#78887b]">
                <th className="pb-2.5 pr-4">Customer</th>
                <th className="pb-2.5 pr-4">Reference</th>
                <th className="pb-2.5 pr-4">Amount</th>
                <th className="pb-2.5 pr-4">Status / Points</th>
                <th className="pb-2.5 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf0e9]">
              {isSampleMode || recentTransactions.length === 0
                ? SAMPLE_TRANSACTIONS.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 pr-4 font-medium text-[#12231c]">
                        {tx.customer}
                      </td>
                      <td className="py-3 pr-4 text-[#5d6f63]">
                        {tx.description}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#12231c]">
                        {tx.amount}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="rounded bg-[#dff3d9] px-2 py-0.5 font-mono text-[10px] text-[#2e6b43]">
                          {tx.points} (Sample)
                        </span>
                      </td>
                      <td className="py-3 text-right font-mono text-[11px] text-[#78887b]">
                        {tx.time}
                      </td>
                    </tr>
                  ))
                : recentTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 pr-4 font-medium text-[#12231c]">
                        {tx.membership.customer.fullName}
                      </td>
                      <td className="py-3 pr-4 text-[#5d6f63]">
                        {tx.reference ?? tx.type}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#12231c]">
                        {(tx.amountMinor / 100).toFixed(2)} {tx.currency}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="rounded bg-[#dff3d9] px-2 py-0.5 font-mono text-[10px] text-[#2e6b43]">
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-3 text-right font-mono text-[11px] text-[#78887b]">
                        {tx.occurredAt.toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
