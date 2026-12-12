import { BarChart3 } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default async function AnalyticsPage() {
  await requireAuth();

  return (
    <SectionPlaceholder
      eyebrow="WaveInsights / Analytics"
      title="Analytics"
      description="Detailed repeat-visit cohorts, redemption rates, and campaign attribution will populate here as live transactions are recorded."
      icon={BarChart3}
      moduleTag="WaveInsights"
      capabilities={[
        "Live overview KPIs connected to PostgreSQL",
        "AuditLog tracking for key business & security events",
        "Planned: Cohort retention & reward ROI breakdowns",
        "All queries strictly isolated by businessId",
      ]}
    />
  );
}
