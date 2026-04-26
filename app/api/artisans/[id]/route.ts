import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const artisan = await prisma.artisan.findUnique({
      where: { userId: params.id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            avatarUrl: true,
            email: true,
          },
        },
        categories: {
          include: {
            category: true,
          },
        },
        interventionZones: true,
      },
    });

    if (!artisan) {
      return NextResponse.json({ error: "Artisan not found" }, { status: 404 });
    }

    const reviews = await prisma.review.findMany({
      where: { targetUserId: params.id },
      include: {
        reviewer: {
          select: {
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    return NextResponse.json({
      artisan: {
        ...artisan,
        categories: artisan.categories.map((c) => c.category),
      },
      reviews,
    });
  } catch (error) {
    console.error("Artisan detail error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

