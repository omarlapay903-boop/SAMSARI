import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-04-10" as Stripe.LatestApiVersion,
});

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

    const { bookingId, method } = await req.json();
    if (!bookingId || !method) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { quote: true },
    });
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const amount = booking.quote.amount;
    const commission = amount * 0.1;
    const artisanPayout = amount - commission;

    if (method === "card") {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: "mad",
        metadata: { bookingId },
      });

      const payment = await prisma.payment.create({
        data: {
          bookingId,
          method: "card",
          stripePaymentIntentId: paymentIntent.id,
          amount,
          commission,
          artisanPayout,
          status: "pending",
        },
      });

      return NextResponse.json({ clientSecret: paymentIntent.client_secret, payment });
    }

    if (method === "paypal") {
      const payment = await prisma.payment.create({
        data: {
          bookingId,
          method: "paypal",
          amount,
          commission,
          artisanPayout,
          status: "pending",
        },
      });

      return NextResponse.json({ paymentId: payment.id, amount });
    }

    if (method === "on_site") {
      const payment = await prisma.payment.create({
        data: {
          bookingId,
          method: "on_site",
          amount,
          commission,
          artisanPayout,
          status: "pending",
        },
      });

      return NextResponse.json({ payment });
    }

    return NextResponse.json({ error: "Invalid method" }, { status: 400 });
  } catch (error) {
    console.error("Payment intent error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

