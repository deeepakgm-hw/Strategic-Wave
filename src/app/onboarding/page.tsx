import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";

export const metadata: Metadata = {
  title: "Business Onboarding — StrategicWave",
  description: "Set up your café or local business profile on StrategicWave.",
};

export default async function OnboardingPage() {
  const user = await requireAuth();
  const completedBusiness = user.memberships.find(
    (m) => m.business.onboardingCompleted
  );

  if (completedBusiness) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#f2f2e9] text-[#12231c]">
      <header className="border-b border-[#12231c]/10 bg-[#0b1713] px-6 py-4 text-[#fffef8]">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <BrandLogo tone="dark" />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b9f7cf]">
            Signed in as {user.email}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
            Step 02 / Business Profile
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            Tell us about your business.
          </h1>
          <p className="mt-2 text-sm text-[#5d6f63]">
            Complete your business profile to initialise your StrategicWave
            loyalty workspace and default points programme.
          </p>
        </div>

        <div className="rounded-xl border border-[#dce4d8] bg-[#fffef8] p-6 shadow-sm sm:p-8">
          <OnboardingForm
            mode="onboarding"
            initialValues={{
              businessEmail: user.email,
            }}
          />
        </div>
      </main>
    </div>
  );
}
