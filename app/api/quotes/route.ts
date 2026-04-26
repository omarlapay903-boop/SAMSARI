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

    const artisan = await prisma.artisan.findUnique({
      where: { userId: decoded.userId },
    });
    if (!artisan) {
      return NextResponse.json({ error: "Artisan only" }, { status: 403 });
    }

    const { requestId, amount, description, estimatedDuration } = await req.json();

    if (!requestId || !amount || !description) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const quote = await prisma.quote.create({
      data: {
        requestId,
        artisanId: decoded.userId,
        amount: parseFloat(amount),
        description,
        estimatedDuration: estimatedDuration || null,
      },
    });

    return NextResponse.json({ quote }, { status: 201 });
  } catch (error) {
    console.error("Quote error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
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

    const { quoteId, status } = await req.json();
    if (!quoteId || !status) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const quote = await prisma.quote.update({
      where: { id: quoteId },
      data: { status },
    });

    if (status === "accepted") {
      const request = await prisma.serviceRequest.findUnique({
        where: { id: quote.requestId },
      });
      if (request) {
        await prisma.booking.create({
          data: {
            quoteId: quote.id,
            clientId: request.clientId,
            artisanId: quote.artisanId,
            scheduledDate: new Date(),
            address: request.city,
          },
        });
      }
    }

    return NextResponse.json({ quote });
  } catch (error) {
    console.error("Quote update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

