import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Inc.",
    text: "Akshaya Consulting helped us refine our go-to-market strategy. Revenue grew 40% within 6 months of implementation.",
    stars: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Founder, GreenLeaf",
    text: "The Growth Plan was exactly what we needed. Clear, actionable steps and excellent follow-through from the team.",
    stars: 5,
  },
  {
    name: "Priya Patel",
    role: "COO, HealthBridge",
    text: "The Business Transformation package restructured our operations. Our team is more efficient and aligned than ever.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">What Our Clients Say</h2>
          <p className="text-foreground/60 max-w-md mx-auto">
            Trusted by businesses of all sizes across multiple industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-background rounded-xl p-6 shadow-sm border border-border"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="text-sm text-foreground/70 mb-4 leading-relaxed italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-foreground/50">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
