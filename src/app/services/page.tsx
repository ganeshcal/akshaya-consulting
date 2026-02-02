import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/services";
import { ShieldCheck, Clock, HeadphonesIcon } from "lucide-react";

export const metadata = {
  title: "Services | Akshaya Consulting",
  description: "Explore our consulting services — from strategy sessions to full business transformation packages.",
};

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Satisfaction Guarantee",
    desc: "Not satisfied? We will work with you until you are, or provide a full refund.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    desc: "Book sessions at times that work for you. Evenings and weekends available.",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    desc: "Every plan includes post-engagement email support to keep you on track.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">Our Services</h1>
          <p className="text-white/80 max-w-lg mx-auto">
            Select a plan to get started. All services include a discovery call
            and personalized approach.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 bg-muted">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-10">
            Our Commitment to You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guarantees.map((g) => (
              <div
                key={g.title}
                className="bg-background rounded-xl p-6 border border-border text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <g.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{g.title}</h3>
                <p className="text-sm text-foreground/60">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "How do sessions work?",
                a: "Sessions are conducted via video call (Zoom or Google Meet). After booking, you will receive a calendar invite with the meeting link and preparation notes.",
              },
              {
                q: "Can I upgrade my plan later?",
                a: "Yes. If you start with a Strategy Session and decide you need more support, we will credit the amount toward a Growth Plan or Transformation Package.",
              },
              {
                q: "What is your refund policy?",
                a: "We offer a full refund if you are not satisfied after the first session. For multi-session packages, unused sessions are fully refundable.",
              },
              {
                q: "Do you work with international clients?",
                a: "Yes, we work with clients globally. We accommodate multiple time zones and have experience across various international markets.",
              },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-border pb-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
