"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Coffee, Loader2 } from "lucide-react";

type FieldErrors = Record<string, string[]>;

export type BusinessFormValues = {
  businessId?: string;
  businessName: string;
  category: string;
  logoUrl: string;
  businessEmail: string;
  contactNumber: string;
  address: string;
  currency: string;
  timezone: string;
};

type OnboardingFormProps = {
  mode?: "onboarding" | "settings";
  initialValues?: Partial<BusinessFormValues>;
};

const CATEGORY_OPTIONS = [
  { value: "CAFE_COFFEE_SHOP", label: "Café / Coffee Shop (MVP Priority)" },
  { value: "BAKERY_PATISSERIE", label: "Bakery / Patisserie" },
  { value: "RESTAURANT_BISTRO", label: "Restaurant / Bistro" },
  { value: "RETAIL_BOUTIQUE", label: "Retail / Local Boutique" },
  { value: "SALON_WELLNESS", label: "Salon / Wellness Studio" },
  { value: "OTHER_LOCAL_BUSINESS", label: "Other Independent Business" },
];

const CURRENCY_OPTIONS = [
  { value: "INR", label: "INR (₹) — Indian Rupee" },
  { value: "USD", label: "USD ($) — US Dollar" },
  { value: "GBP", label: "GBP (£) — British Pound" },
  { value: "EUR", label: "EUR (€) — Euro" },
  { value: "AED", label: "AED — UAE Dirham" },
  { value: "SGD", label: "SGD — Singapore Dollar" },
];

const TIMEZONE_OPTIONS = [
  { value: "Asia/Kolkata", label: "Asia/Kolkata (IST, UTC+5:30)" },
  { value: "UTC", label: "UTC (Coordinated Universal Time)" },
  { value: "Europe/London", label: "Europe/London (GMT/BST)" },
  { value: "America/New_York", label: "America/New_York (ET)" },
  { value: "Asia/Dubai", label: "Asia/Dubai (GST, UTC+4:00)" },
  { value: "Asia/Singapore", label: "Asia/Singapore (SGT, UTC+8:00)" },
];

export function OnboardingForm({
  mode = "onboarding",
  initialValues,
}: OnboardingFormProps) {
  const router = useRouter();

  const [businessName, setBusinessName] = useState(
    initialValues?.businessName ?? ""
  );
  const [category, setCategory] = useState(
    initialValues?.category ?? "CAFE_COFFEE_SHOP"
  );
  const [logoUrl, setLogoUrl] = useState(initialValues?.logoUrl ?? "");
  const [businessEmail, setBusinessEmail] = useState(
    initialValues?.businessEmail ?? ""
  );
  const [contactNumber, setContactNumber] = useState(
    initialValues?.contactNumber ?? ""
  );
  const [address, setAddress] = useState(initialValues?.address ?? "");
  const [currency, setCurrency] = useState(initialValues?.currency ?? "INR");
  const [timezone, setTimezone] = useState(
    initialValues?.timezone ?? "Asia/Kolkata"
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setFieldErrors({});
    setLoading(true);

    const endpoint =
      mode === "settings"
        ? "/api/business/profile"
        : "/api/business/onboarding";
    const method = mode === "settings" ? "PATCH" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(initialValues?.businessId
            ? { businessId: initialValues.businessId }
            : {}),
          businessName,
          category,
          logoUrl,
          businessEmail,
          contactNumber,
          address,
          currency,
          timezone,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error ?? "Unable to save business profile.");
        setFieldErrors(json.fieldErrors ?? {});
        setLoading(false);
        return;
      }

      if (mode === "settings") {
        setSuccessMsg("Business profile updated successfully.");
        setLoading(false);
        router.refresh();
        return;
      }

      router.push(json.data.redirectTo || "/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-[#9cd5a6] bg-[#dff3d9] px-4 py-3 text-sm text-[#183329]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2e6b43]" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="businessName"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Business Name *
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="The Daily Grind"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          {fieldErrors.businessName?.[0] && (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.businessName[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Business Category *
          </label>
          <div className="relative">
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] focus:border-[#0b1713] focus:outline-none"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          {category === "CAFE_COFFEE_SHOP" && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#2e6b43]">
              <Coffee className="h-3.5 w-3.5" />
              Optimised for cafés &amp; coffee shops in this milestone.
            </p>
          )}
          {fieldErrors.category?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.category[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="logoUrl"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Business Logo URL (Optional)
          </label>
          <input
            id="logoUrl"
            name="logoUrl"
            type="url"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://yourcafe.com/logo.png"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          {fieldErrors.logoUrl?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.logoUrl[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="hello@thedailygrind.in"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          {fieldErrors.businessEmail?.[0] && (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.businessEmail[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contactNumber"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Contact Number *
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            required
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="+91 9380362266"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          {fieldErrors.contactNumber?.[0] && (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.contactNumber[0]}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="address"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Business Address *
          </label>
          <textarea
            id="address"
            name="address"
            rows={2}
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="12th Main Road, Indiranagar, Bengaluru 560038"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          {fieldErrors.address?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.address[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="currency"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Currency *
          </label>
          <select
            id="currency"
            name="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] focus:border-[#0b1713] focus:outline-none"
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {fieldErrors.currency?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.currency[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="timezone"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
          >
            Time Zone *
          </label>
          <select
            id="timezone"
            name="timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] focus:border-[#0b1713] focus:outline-none"
          >
            {TIMEZONE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {fieldErrors.timezone?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.timezone[0]}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b1713] px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-[#d8ff63] transition hover:bg-[#183329] disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : mode === "settings" ? (
            "Save business profile"
          ) : (
            <>
              Complete setup &amp; open console
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
