import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAuth();
  const membership = user.memberships.find(
    (m) => m.business.onboardingCompleted
  );

  if (!membership) {
    redirect("/onboarding");
  }

  return (
    <DashboardShell
      businessName={membership.business.name}
      businessCategory={membership.business.category}
      userName={user.name}
      userRole={membership.role}
    >
      {children}
    </DashboardShell>
  );
}
