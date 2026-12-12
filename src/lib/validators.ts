import { z } from "zod";

export const BUSINESS_CATEGORIES = [
  "CAFE_COFFEE_SHOP",
  "BAKERY_PATISSERIE",
  "RESTAURANT_BISTRO",
  "RETAIL_BOUTIQUE",
  "SALON_WELLNESS",
  "OTHER_LOCAL_BUSINESS",
] as const;

export const CURRENCIES = ["INR", "USD", "GBP", "EUR", "AED", "SGD"] as const;

export const TIMEZONES = [
  "Asia/Kolkata",
  "UTC",
  "Europe/London",
  "America/New_York",
  "Asia/Dubai",
  "Asia/Singapore",
] as const;

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be under 80 characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be under 128 characters.")
    .regex(
      /^(?=.*[A-Za-z])(?=.*\d).+$/,
      "Password must include at least one letter and one number."
    ),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const onboardingSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters.")
    .max(100, "Business name must be under 100 characters."),
  category: z.enum(BUSINESS_CATEGORIES, {
    message: "Please select a valid business category.",
  }),
  logoUrl: z
    .string()
    .trim()
    .optional()
    .transform((val) => (val === "" ? undefined : val))
    .refine(
      (val) =>
        !val ||
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("/"),
      "Logo URL must start with https://, http://, or /."
    ),
  businessEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid business email address."),
  contactNumber: z
    .string()
    .trim()
    .min(7, "Contact number must be at least 7 digits.")
    .max(20, "Contact number must be under 20 characters."),
  address: z
    .string()
    .trim()
    .min(5, "Business address must be at least 5 characters.")
    .max(250, "Business address must be under 250 characters."),
  currency: z.enum(CURRENCIES, {
    message: "Please select a supported currency.",
  }),
  timezone: z.enum(TIMEZONES, {
    message: "Please select a supported time zone.",
  }),
});
