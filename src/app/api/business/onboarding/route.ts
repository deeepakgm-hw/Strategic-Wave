import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/api-response";
import { onboardingSchema } from "@/lib/validators";

function toSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || "business"}-${suffix}`;
}

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return apiError("Authentication required.", 401);
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return apiError("Invalid JSON request body.", 400);
    }

    const parsed = onboardingSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "Please check the business profile fields.",
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    const data = parsed.data;
    const existingMembership = user.memberships[0];

    const business = await prisma.$transaction(async (tx) => {
      if (existingMembership) {
        const updated = await tx.business.update({
          where: { id: existingMembership.businessId },
          data: {
            name: data.businessName,
            category: data.category,
            onboardingCompleted: true,
            profile: {
              upsert: {
                create: {
                  logoUrl: data.logoUrl ?? null,
                  businessEmail: data.businessEmail,
                  contactNumber: data.contactNumber,
                  address: data.address,
                  currency: data.currency,
                  timezone: data.timezone,
                },
                update: {
                  logoUrl: data.logoUrl ?? null,
                  businessEmail: data.businessEmail,
                  contactNumber: data.contactNumber,
                  address: data.address,
                  currency: data.currency,
                  timezone: data.timezone,
                },
              },
            },
          },
          include: { profile: true },
        });

        await tx.auditLog.create({
          data: {
            businessId: updated.id,
            actorUserId: user.id,
            action: "BUSINESS_ONBOARDED",
            entityType: "Business",
            entityId: updated.id,
          },
        });

        return updated;
      }

      const created = await tx.business.create({
        data: {
          slug: toSlug(data.businessName),
          name: data.businessName,
          category: data.category,
          onboardingCompleted: true,
          members: {
            create: {
              userId: user.id,
              role: "OWNER",
            },
          },
          profile: {
            create: {
              logoUrl: data.logoUrl ?? null,
              businessEmail: data.businessEmail,
              contactNumber: data.contactNumber,
              address: data.address,
              currency: data.currency,
              timezone: data.timezone,
            },
          },
          loyaltyPrograms: {
            create: {
              name: `${data.businessName} Club`,
              description:
                "Default points loyalty programme created during onboarding.",
              type: "POINTS",
              pointsPerUnit: 1,
              unitAmount: 100,
              isActive: true,
            },
          },
        },
        include: { profile: true },
      });

      await tx.auditLog.create({
        data: {
          businessId: created.id,
          actorUserId: user.id,
          action: "BUSINESS_ONBOARDED",
          entityType: "Business",
          entityId: created.id,
        },
      });

      return created;
    });

    return apiSuccess({ business, redirectTo: "/dashboard" }, 201);
  } catch (error) {
    console.error("Onboarding error:", error);
    return apiError("Unable to save business profile.", 500);
  }
}
