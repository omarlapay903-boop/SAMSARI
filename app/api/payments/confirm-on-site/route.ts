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

    const { paymentId } = await req.json();
    if (!paymentId) {
      return NextResponse.json({ error: "Missing paymentId" }, { status: 400 });
    }

    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: { status: "completed" },
    });

    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: { status: "completed" },
    });

    return NextResponse.json({ payment });
  } catch (error) {
    console.error("Confirm on-site error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

