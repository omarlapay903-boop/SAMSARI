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

    const { bookingId, targetUserId, rating, comment } = await req.json();
    if (!bookingId || !targetUserId || !rating) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        bookingId,
        reviewerId: decoded.userId,
        targetUserId,
        rating,
        comment: comment || null,
      },
    });

    const avg = await prisma.review.aggregate({
      where: { targetUserId },
      _avg: { rating: true },
      _count: { id: true },
    });

    await prisma.artisan.update({
      where: { userId: targetUserId },
      data: {
        avgRating: avg._avg.rating || 0,
        totalReviews: avg._count.id,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("Review error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

