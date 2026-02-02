"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Service, formatPrice } from "@/lib/services";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:shadow-lg hover:-translate-y-1 ${
        service.popular
          ? "border-primary shadow-md ring-2 ring-primary/20"
          : "border-border hover:border-primary/30"
      }`}
    >
      {service.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-semibold rounded-full">
          Most Popular
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-xl font-bold">{service.name}</h3>
        <p className="mt-1 text-sm text-foreground/60">{service.duration}</p>
      </div>

      <div className="mb-4">
        <span className="text-3xl font-bold text-primary">
          {formatPrice(service.price)}
        </span>
      </div>

      <p className="text-sm text-foreground/70 mb-6 leading-relaxed">
        {service.description}
      </p>

      <ul className="space-y-2.5 mb-8 flex-1">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check size={16} className="text-success shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/checkout/${service.id}`}
        className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold transition-all ${
          service.popular
            ? "bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md"
            : "bg-muted text-foreground hover:bg-primary hover:text-white"
        }`}
      >
        Select Plan
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
