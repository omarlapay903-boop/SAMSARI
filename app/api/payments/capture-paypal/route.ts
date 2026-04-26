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

    const { paymentId, paypalOrderId } = await req.json();
    if (!paymentId || !paypalOrderId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        paypalOrderId,
        status: "completed",
      },
    });

    return NextResponse.json({ payment });
  } catch (error) {
    console.error("PayPal capture error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

