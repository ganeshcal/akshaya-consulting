export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number; // in cents
  duration: string;
  features: string[];
  popular?: boolean;
}

export const services: Service[] = [
  {
    id: "strategy-session",
    name: "Strategy Session",
    description: "One-on-one consultation to align your business goals with actionable strategies.",
    longDescription:
      "Get personalized guidance from our senior consultants. We analyze your current business landscape, identify opportunities, and create a clear roadmap for growth. Perfect for startups and established businesses looking for fresh perspective.",
    price: 15000, // $150.00
    duration: "60 minutes",
    features: [
      "1-on-1 video consultation",
      "Business analysis report",
      "Actionable recommendations",
      "Follow-up email summary",
    ],
  },
  {
    id: "growth-plan",
    name: "Growth Plan",
    description: "Comprehensive growth strategy with market analysis and implementation roadmap.",
    longDescription:
      "Our most popular package. We conduct thorough market research, competitor analysis, and develop a detailed growth plan tailored to your business. Includes two follow-up sessions to track progress.",
    price: 45000, // $450.00
    duration: "3 sessions over 2 weeks",
    features: [
      "Market & competitor analysis",
      "Custom growth roadmap",
      "Financial projections",
      "3 consultation sessions",
      "30-day email support",
    ],
    popular: true,
  },
  {
    id: "transformation-package",
    name: "Business Transformation",
    description: "End-to-end consulting for businesses ready for significant organizational change.",
    longDescription:
      "For businesses undergoing major transitions — whether scaling, pivoting, or restructuring. We embed with your team to drive measurable change across operations, marketing, and strategy.",
    price: 150000, // $1,500.00
    duration: "4 weeks engagement",
    features: [
      "Full business audit",
      "Organizational restructuring plan",
      "Weekly strategy sessions",
      "Team workshops",
      "KPI dashboard setup",
      "90-day support & check-ins",
    ],
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
