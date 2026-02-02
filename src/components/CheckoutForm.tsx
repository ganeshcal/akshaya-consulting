"use client";

import { useState, FormEvent } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { formatPrice } from "@/lib/services";

interface CheckoutFormProps {
  amount: number;
  serviceName: string;
}

export default function CheckoutForm({ amount, serviceName }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (!email || !name) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment/success`,
          receipt_email: email,
          payment_method_data: {
            billing_details: {
              name,
              email,
            },
          },
        },
      });

      if (error) {
        if (error.type === "card_error" || error.type === "validation_error") {
          toast.error(error.message ?? "Payment failed. Please try again.");
        } else {
          toast.error("An unexpected error occurred. Please try again.");
        }
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Info */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          Your Information
        </h3>
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="w-full px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Payment */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          Payment Details
        </h3>
        <PaymentElement
          options={{
            layout: "tabs",
          }}
        />
      </div>

      {/* Order Summary */}
      <div className="bg-muted rounded-lg p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground/70">{serviceName}</span>
          <span className="font-bold text-lg">{formatPrice(amount)}</span>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
      >
        {isProcessing ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Lock size={16} />
            Pay {formatPrice(amount)}
          </>
        )}
      </button>

      {/* Trust indicators */}
      <div className="flex items-center justify-center gap-4 text-xs text-foreground/50">
        <span className="flex items-center gap-1">
          <ShieldCheck size={14} />
          SSL Encrypted
        </span>
        <span>|</span>
        <span>Powered by Stripe</span>
      </div>
    </form>
  );
}
