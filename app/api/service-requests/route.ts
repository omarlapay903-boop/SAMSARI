import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);
    if (!decoded?.userId) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await req.json();
    const {
      categoryId,
      title,
      description,
      photos,
      budgetMin,
      budgetMax,
      urgency,
      city,
      latitude,
      longitude,
    } = body;

    if (!categoryId || !title || !description || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const request = await prisma.serviceRequest.create({
      data: {
        clientId: decoded.userId,
        categoryId,
        title,
        description,
        photos: JSON.stringify(photos || []),
        budgetMin: budgetMin ? parseFloat(budgetMin) : null,
        budgetMax: budgetMax ? parseFloat(budgetMax) : null,
        urgency: urgency || "normal",
        city,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
      },
    });

    return NextResponse.json({ request }, { status: 201 });
  } catch (error) {
    console.error("Service request error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const clientId = searchParams.get("clientId");

    const where: any = {};
    if (clientId) where.clientId = clientId;

    const requests = await prisma.serviceRequest.findMany({
      where,
      include: {
        category: true,
        client: {
          select: {
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
        quotes: {
          include: {
            artisan: {
              include: {
                user: {
                  select: {
                    firstName: true,
                    lastName: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ requests });
  } catch (error) {
    console.error("Get service requests error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

