import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/api-response";
import { loginSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return apiError("Invalid JSON request body.", 400);
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "Please enter a valid email and password.",
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        passwordHash: true,
        memberships: {
          orderBy: { createdAt: "asc" },
          select: {
            business: {
              select: {
                id: true,
                onboardingCompleted: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return apiError("Invalid email or password.", 401);
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return apiError("Invalid email or password.", 401);
    }

    await setSessionCookie({ sub: user.id, email: user.email });

    await prisma.auditLog.create({
      data: {
        actorUserId: user.id,
        businessId: user.memberships[0]?.business.id ?? null,
        action: "USER_LOGGED_IN",
        entityType: "User",
        entityId: user.id,
      },
    });

    const hasCompletedOnboarding = user.memberships.some(
      (m) => m.business.onboardingCompleted
    );

    return apiSuccess({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      redirectTo: hasCompletedOnboarding ? "/dashboard" : "/onboarding",
    });
  } catch (error) {
    console.error("Login error:", error);
    return apiError("Unable to sign in right now.", 500);
  }
}
