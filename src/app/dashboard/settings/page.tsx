import { requireAuth } from "@/lib/auth";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";

export default async function SettingsPage() {
  const user = await requireAuth();
  const membership = user.memberships.find(
    (m) => m.business.onboardingCompleted
  )!;
  const business = membership.business;
  const profile = business.profile;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
          Workspace / Settings
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
          Business Profile Settings
        </h1>
        <p className="mt-1 text-sm text-[#5d6f63]">
          Update your business details, currency, and time zone. Changes are
          scoped strictly to your tenant ({business.slug}).
        </p>
      </div>

      <div className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6 sm:p-8">
        <OnboardingForm
          mode="settings"
          initialValues={{
            businessId: business.id,
            businessName: business.name,
            category: business.category,
            logoUrl: profile?.logoUrl ?? "",
            businessEmail: profile?.businessEmail ?? user.email,
            contactNumber: profile?.contactNumber ?? "",
            address: profile?.address ?? "",
            currency: profile?.currency ?? "INR",
            timezone: profile?.timezone ?? "Asia/Kolkata",
          }}
        />
      </div>
    </div>
  );
}
