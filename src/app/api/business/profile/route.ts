import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireBusinessContext } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/api-response";
import { onboardingSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const businessId = request.nextUrl.searchParams.get("businessId");
  const ctx = await requireBusinessContext(businessId);

  if (ctx.error === "UNAUTHORIZED") {
    return apiError("Authentication required.", 401);
  }
  if (ctx.error === "FORBIDDEN" || !ctx.membership) {
    return apiError("You do not have access to this business.", 403);
  }

  return apiSuccess({
    business: ctx.membership.business,
    role: ctx.membership.role,
  });
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return apiError("Invalid JSON request body.", 400);
    }

    const requestedBusinessId =
      typeof body.businessId === "string" ? body.businessId : null;
    const ctx = await requireBusinessContext(requestedBusinessId, [
      "OWNER",
      "ADMIN",
    ]);

    if (ctx.error === "UNAUTHORIZED") {
      return apiError("Authentication required.", 401);
    }
    if (ctx.error === "FORBIDDEN" || !ctx.membership || !ctx.user) {
      return apiError("You do not have permission to update this business.", 403);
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
    const businessId = ctx.membership.businessId;

    const updated = await prisma.$transaction(async (tx) => {
      const business = await tx.business.update({
        where: { id: businessId },
        data: {
          name: data.businessName,
          category: data.category,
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
          businessId,
          actorUserId: ctx.user.id,
          action: "BUSINESS_PROFILE_UPDATED",
          entityType: "Business",
          entityId: businessId,
        },
      });

      return business;
    });

    return apiSuccess({ business: updated });
  } catch (error) {
    console.error("Update profile error:", error);
    return apiError("Unable to update business profile.", 500);
  }
}
