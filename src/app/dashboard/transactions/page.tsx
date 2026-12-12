import { ReceiptText } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { SectionPlaceholder } from "@/components/dashboard/SectionPlaceholder";

export default async function TransactionsPage() {
  await requireAuth();

  return (
    <SectionPlaceholder
      eyebrow="WaveConnect & Ledger / Transactions"
      title="Transactions"
      description="Purchase events and points adjustments will appear here. Every transaction uses a business-scoped idempotency key to prevent duplicate reward credits."
      icon={ReceiptText}
      moduleTag="WaveConnect & Ledger"
      capabilities={[
        "Transaction table with unique (businessId, idempotencyKey) constraint",
        "Immutable PointsLedger entries for EARN, REDEEM, ADJUST, and EXPIRE",
        "Multi-currency minor-unit storage matching business settings",
        "Upcoming: POS & billing webhook ingestion (WaveConnect)",
      ]}
    />
  );
}
