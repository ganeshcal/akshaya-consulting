import Link from "next/link";
import { ArrowRight, Award, Briefcase, GraduationCap } from "lucide-react";

export const metadata = {
  title: "About | Akshaya Consulting",
  description: "Learn about our team, mission, and approach to strategic business consulting.",
};

const team = [
  {
    name: "Akshaya Ramanathan",
    role: "Founder & Lead Consultant",
    bio: "15+ years in management consulting. Former McKinsey engagement manager with deep expertise in growth strategy and operational transformation.",
  },
  {
    name: "David Kim",
    role: "Senior Strategy Consultant",
    bio: "Ex-BCG with 10 years in market entry strategy. Specializes in helping technology companies scale across new markets.",
  },
  {
    name: "Elena Rodriguez",
    role: "Operations Consultant",
    bio: "8 years in operations excellence. Expert in process optimization, team alignment, and KPI-driven performance management.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">About Us</h1>
          <p className="text-white/80 max-w-lg mx-auto">
            A team of senior consultants dedicated to helping businesses grow
            strategically and sustainably.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Award,
                title: "Our Mission",
                text: "To democratize access to world-class business strategy, making expert consulting accessible to businesses of all sizes.",
              },
              {
                icon: Briefcase,
                title: "Our Approach",
                text: "Data-driven analysis combined with hands-on execution. We do not just advise — we partner with you to implement change.",
              },
              {
                icon: GraduationCap,
                title: "Our Expertise",
                text: "Deep domain knowledge across technology, healthcare, retail, and professional services industries.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Team */}
          <h2 className="text-2xl font-bold text-center mb-10">Meet the Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-border p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary font-bold text-xl">
                  {member.name[0]}
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-xs text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted text-center">
        <div className="max-w-lg mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Want to work with us?</h2>
          <p className="text-foreground/60 mb-6">
            We would love to hear about your business challenges and explore how
            we can help.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            View Our Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
