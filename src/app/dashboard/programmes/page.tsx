import { Sparkles } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ProgrammesPage() {
  const user = await requireAuth();
  const membership = user.memberships.find(
    (m) => m.business.onboardingCompleted
  )!;

  const programs = await prisma.loyaltyProgram.findMany({
    where: { businessId: membership.businessId },
    orderBy: { createdAt: "asc" },
    include: {
      _count: {
        select: { memberships: true, rewards: true },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
          WaveRewards / Loyalty Programmes
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
          Loyalty Programmes
        </h1>
        <p className="mt-1 text-sm text-[#5d6f63]">
          Manage your café&apos;s points, stamp, and tier rules.
        </p>
      </div>

      {programs.length === 0 ? (
        <div className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-8 text-center">
          <p className="text-sm text-[#5d6f63]">
            No loyalty programmes found for this business yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {programs.map((program) => (
            <div
              key={program.id}
              className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0b1713] text-[#d8ff63]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#12231c]">
                      {program.name}
                    </h2>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#47705a]">
                      {program.type} Programme
                    </span>
                  </div>
                </div>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                    program.isActive
                      ? "bg-[#dff3d9] text-[#2e6b43]"
                      : "bg-[#f2f2e9] text-[#5d6f63]"
                  }`}
                >
                  {program.isActive ? "Active" : "Paused"}
                </span>
              </div>

              {program.description && (
                <p className="mt-4 text-sm text-[#5d6f63]">
                  {program.description}
                </p>
              )}

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#e5ebe2] pt-4 text-center">
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#78887b]">
                    Earn Rate
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#12231c]">
                    {program.pointsPerUnit} pt / {program.unitAmount}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#78887b]">
                    Members
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#12231c]">
                    {program._count.memberships}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#78887b]">
                    Rewards
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#12231c]">
                    {program._count.rewards}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
