import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Target,
  Users,
  TrendingUp,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import Testimonials from "@/components/Testimonials";
import { services } from "@/lib/services";

const stats = [
  { label: "Clients Served", value: "200+" },
  { label: "Revenue Generated", value: "$50M+" },
  { label: "Satisfaction Rate", value: "98%" },
  { label: "Years of Experience", value: "8+" },
];

const whyUs = [
  {
    icon: Target,
    title: "Tailored Strategy",
    desc: "Every business is unique. We create custom strategies aligned with your specific goals and market conditions.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven",
    desc: "Our recommendations are backed by thorough market research, analytics, and proven frameworks.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    desc: "Work directly with senior consultants who are invested in your success from day one.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    desc: "We set clear KPIs and track progress so you can see the real impact of our work.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-4">
              Strategic Business Consulting
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Grow Your Business with{" "}
              <span className="text-accent-light">Confidence</span>
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-xl">
              From strategy sessions to full-scale transformation, we partner with
              you to unlock growth, streamline operations, and drive measurable
              results.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-primary font-semibold rounded-lg hover:bg-accent-light hover:text-primary-dark transition-all shadow-lg hover:shadow-xl"
              >
                View Services
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
              >
                Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-bold text-primary">
                  {s.value}
                </p>
                <p className="text-sm text-foreground/60 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">Why Choose Akshaya</h2>
            <p className="text-foreground/60 max-w-md mx-auto">
              We bring strategic thinking, hands-on execution, and
              accountability to every engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3">Our Services</h2>
            <p className="text-foreground/60 max-w-md mx-auto">
              Choose the plan that fits your needs. All plans include a
              satisfaction guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-white/80 mb-8">
            Book a free 15-minute discovery call to discuss your goals and how
            we can help you achieve them.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-accent-light transition-all shadow-lg"
          >
            Schedule a Call
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
