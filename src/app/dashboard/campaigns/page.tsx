import { Megaphone } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default async function CampaignsPage() {
  await requireAuth();

  return (
    <SectionPlaceholder
      eyebrow="WaveNotify & WaveGrowth / Campaigns"
      title="Campaigns"
      description="Permission-based customer communications and retention workflows are scoped for an upcoming milestone after core loyalty operations."
      icon={Megaphone}
      moduleTag="WaveNotify & WaveGrowth"
      capabilities={[
        "Planned module: permission-based customer notifications",
        "Planned module: repeat-visit & lapsed-customer segments",
        "Tenant-isolated customer contact preferences",
        "No automated campaigns are active in this milestone",
      ]}
    />
  );
}
