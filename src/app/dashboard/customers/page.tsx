import { Users } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default async function CustomersPage() {
  await requireAuth();

  return (
    <SectionPlaceholder
      eyebrow="WavePass & Directory / Customers"
      title="Customers"
      description="Your café's customer directory and loyalty memberships will appear here once customers enrol via QR code or staff check-in."
      icon={Users}
      moduleTag="Customer Directory"
      capabilities={[
        "Tenant-isolated Customer & Membership tables ready in PostgreSQL",
        "Unique memberCode per business for QR checkout identification",
        "Auditable PointsLedger balance per membership",
        "Upcoming: QR enrolment flow & Wallet pass issuance (WavePass)",
      ]}
    />
  );
}
