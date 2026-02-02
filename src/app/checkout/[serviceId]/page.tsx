"use client";

import { useEffect, useState, use } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { ArrowLeft, Shield, Loader2 } from "lucide-react";
import Link from "next/link";
import { getStripe } from "@/lib/stripe";
import { getServiceById, formatPrice, type Service } from "@/lib/services";
import CheckoutForm from "@/components/CheckoutForm";

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = use(params);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const service: Service | undefined = getServiceById(serviceId);

  useEffect(() => {
    if (!service) {
      setError("Service not found.");
      setLoading(false);
      return;
    }

    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serviceId }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to initialize payment.");
        setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [serviceId, service]);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold mb-2">Service Not Found</h1>
        <p className="text-foreground/60 mb-6">
          The service you are looking for does not exist.
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm text-foreground/60 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Services
        </Link>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Order Summary Sidebar */}
          <div className="md:col-span-2 order-2 md:order-1">
            <div className="sticky top-24 bg-muted rounded-xl p-6 border border-border">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div>
                  <p className="font-semibold">{service.name}</p>
                  <p className="text-xs text-foreground/50">{service.duration}</p>
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground/60">Subtotal</span>
                  <span>{formatPrice(service.price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground/60">Tax</span>
                  <span className="text-foreground/50">Calculated at checkout</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary text-lg">
                    {formatPrice(service.price)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-foreground/50">
                <Shield size={14} />
                <span>Secure checkout powered by Stripe</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="md:col-span-3 order-1 md:order-2">
            <h1 className="text-2xl font-bold mb-6">Checkout</h1>

            {loading && (
              <div className="flex flex-col items-center justify-center py-20 text-foreground/60">
                <Loader2 size={32} className="animate-spin mb-3" />
                <p className="text-sm">Preparing secure checkout...</p>
              </div>
            )}

            {error && (
              <div className="bg-error/10 border border-error/20 rounded-lg p-4 text-sm text-error">
                <p className="font-medium mb-1">Payment initialization failed</p>
                <p>{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-medium underline hover:no-underline"
                >
                  Try again
                </button>
              </div>
            )}

            {clientSecret && (
              <Elements
                stripe={getStripe()}
                options={{
                  clientSecret,
                  appearance: {
                    theme: "stripe",
                    variables: {
                      colorPrimary: "#1e40af",
                      borderRadius: "8px",
                      fontFamily: "inherit",
                    },
                  },
                }}
              >
                <CheckoutForm
                  amount={service.price}
                  serviceName={service.name}
                />
              </Elements>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
