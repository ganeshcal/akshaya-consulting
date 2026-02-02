import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServiceById } from "@/lib/services";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2026-01-28.clover",
});

export async function POST(request: NextRequest) {
  try {
    const { serviceId } = await request.json();

    if (!serviceId || typeof serviceId !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid service ID." },
        { status: 400 }
      );
    }

    const service = getServiceById(serviceId);
    if (!service) {
      return NextResponse.json(
        { error: "Service not found." },
        { status: 404 }
      );
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: service.price,
      currency: "usd",
      automatic_payment_methods: { enabled: true },
      metadata: {
        serviceId: service.id,
        serviceName: service.name,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      amount: service.price,
      serviceName: service.name,
    });
  } catch (error) {
    console.error("Payment intent creation failed:", error);
    return NextResponse.json(
      { error: "Failed to create payment. Please try again." },
      { status: 500 }
    );
  }
}
