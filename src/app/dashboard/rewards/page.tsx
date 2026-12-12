import { Gift } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default async function RewardsPage() {
  await requireAuth();

  return (
    <SectionPlaceholder
      eyebrow="WaveRewards / Catalogue"
      title="Rewards"
      description="Configure free coffees, discounts, and special perks for your regulars. Reward definitions and redemptions are backed by an auditable points ledger."
      icon={Gift}
      moduleTag="WaveRewards"
      capabilities={[
        "Reward & Redemption models configured in PostgreSQL",
        "Idempotent redemption keys prevent double-spending points",
        "Linked to active LoyaltyProgram rules per business",
        "Upcoming: Self-serve reward builder & counter redemption",
      ]}
    />
  );
}
