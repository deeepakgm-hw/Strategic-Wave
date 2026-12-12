import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/api-response";
import { registerSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return apiError("Invalid JSON request body.", 400);
    }

    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(
        "Please check the highlighted fields.",
        400,
        parsed.error.flatten().fieldErrors
      );
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return apiError("An account with this email already exists.", 409, {
        email: ["An account with this email already exists."],
      });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.$transaction(async (tx) => {
      const createdUser = await tx.user.create({
        data: {
          name,
          email,
          passwordHash,
        },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
        },
      });

      await tx.auditLog.create({
        data: {
          actorUserId: createdUser.id,
          action: "USER_REGISTERED",
          entityType: "User",
          entityId: createdUser.id,
          metadata: { email: createdUser.email },
        },
      });

      return createdUser;
    });

    await setSessionCookie({ sub: user.id, email: user.email });

    return apiSuccess(
      {
        user,
        redirectTo: "/onboarding",
      },
      201
    );
  } catch (error) {
    console.error("Register error:", error);
    return apiError("Unable to create account right now.", 500);
  }
}
