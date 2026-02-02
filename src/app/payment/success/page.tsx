"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Mail, Calendar, Loader2 } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState<"loading" | "success" | "processing">("loading");

  useEffect(() => {
    const redirectStatus = searchParams.get("redirect_status");
    if (redirectStatus === "succeeded") {
      setPaymentStatus("success");
    } else {
      setPaymentStatus("processing");
    }
  }, [searchParams]);

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={36} className="text-success" />
        </div>

        <h1 className="text-3xl font-bold mb-3">
          {paymentStatus === "success" ? "Payment Successful!" : "Payment Processing"}
        </h1>

        <p className="text-foreground/60 mb-8 leading-relaxed">
          {paymentStatus === "success"
            ? "Thank you for your purchase. You will receive a confirmation email shortly with your booking details."
            : "Your payment is being processed. You will receive a confirmation email once it is complete."}
        </p>

        {/* Next Steps */}
        <div className="bg-muted rounded-xl p-6 mb-8 text-left space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-foreground/70">
            What happens next
          </h3>
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Confirmation Email</p>
              <p className="text-xs text-foreground/50">
                Check your inbox for a receipt and booking confirmation.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Schedule Your Session</p>
              <p className="text-xs text-foreground/50">
                You will receive a scheduling link to pick a time that works for you.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            Back to Home
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}

function LoadingFallback() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <Loader2 size={36} className="animate-spin text-primary mx-auto mb-4" />
        <p className="text-foreground/60">Loading payment status...</p>
      </div>
    </section>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
