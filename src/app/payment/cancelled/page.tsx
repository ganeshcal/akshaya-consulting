import Link from "next/link";
import { XCircle, ArrowLeft, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Payment Cancelled | Akshaya Consulting",
};

export default function PaymentCancelledPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-6">
          <XCircle size={36} className="text-error" />
        </div>

        <h1 className="text-3xl font-bold mb-3">Payment Cancelled</h1>

        <p className="text-foreground/60 mb-8 leading-relaxed">
          Your payment was not completed. No charges have been made to your
          account. You can try again or reach out if you need assistance.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
          >
            <MessageCircle size={16} />
            Get Help
          </Link>
        </div>
      </div>
    </section>
  );
}
