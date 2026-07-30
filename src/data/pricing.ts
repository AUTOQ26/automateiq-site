export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight: boolean;
  timeline: string;
  idealFor: string;
  extendedDetails: string[];
  ctaLabel?: string;
  paymentLink?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter AI",
    price: "1,500",
    description: "Entry-level automation for small businesses ready to save time.",
    features: [
      "1 AI Chatbot for your website",
      "Basic workflow automation (up to 3 automations)",
      "Monthly performance review",
      "Email support",
      "1 revision cycle per month",
    ],
    highlight: false,
    timeline: "1–2 weeks",
    idealFor: "Businesses with 1–10 employees",
    extendedDetails: [
      "Tailored chatbot trained on your FAQs and services",
      "Lead capture form integration with email notifications",
      "Up to 3 n8n / Zapier workflow automations",
      "30-minute team training session",
      "30 days of post-launch email support",
    ],
    ctaLabel: "Book a Call",
    paymentLink: "https://buy.stripe.com/00w9AT6yj6Lx9YQ8ehcAo00",
  },
  {
    name: "Growth AI",
    price: "3,500",
    description: "Comprehensive automation for growing businesses scaling their ops.",
    features: [
      "Everything in Starter AI",
      "AI Voice Agent for phone calls",
      "Advanced multi-step workflows",
      "CRM integration & lead automation",
      "AI content generation (4 pieces/month)",
      "Priority Slack/email support",
      "Bi-weekly optimisation calls",
    ],
    highlight: true,
    timeline: "2–4 weeks",
    idealFor: "Businesses with 10–50 employees",
    extendedDetails: [
      "Multi-channel chatbot (web + SMS + Messenger)",
      "AI voice agent with appointment booking",
      "CRM sync with HubSpot, Salesforce, Pipedrive, or Zoho",
      "Advanced multi-step workflows with conditional logic",
      "4 AI-generated blog posts or social campaigns per month",
      "Bi-weekly strategy calls for the first 3 months",
      "90 days of priority support",
    ],
    ctaLabel: "Book a Call",
    paymentLink: "https://buy.stripe.com/eVq4gzf4P6Lx9YQdyBcAo01",
  },
  {
    name: "Scale AI",
    price: "6,000",
    description: "Full-suite enterprise automation with dedicated support.",
    features: [
      "Everything in Growth AI",
      "Custom AI Assistant trained on your docs",
      "Unlimited workflow automations",
      "Staff AI training & workshops",
      "Custom integrations & API work",
      "Dedicated account manager",
      "24/7 priority support",
      "Quarterly strategy sessions",
    ],
    highlight: false,
    timeline: "4–8 weeks",
    idealFor: "Businesses with 50+ employees",
    extendedDetails: [
      "Custom AI assistant with RAG (trained on your documents, policies, SOPs)",
      "Unlimited workflow automations across departments",
      "Full staff training programme (up to 3 workshops)",
      "Custom API integrations with legacy or proprietary systems",
      "Dedicated account manager with quarterly business reviews",
      "24/7 priority support with 2-hour response SLA",
      "Advanced analytics dashboard with ROI tracking",
    ],
    ctaLabel: "Book a Call",
    paymentLink: "https://buy.stripe.com/eVq3cv09Vfi3ef6cuxcAo02",
  },
];

/* Shared FAQ data */
export const faqData = [
  {
    question: "What's included in the project fee?",
    answer:
      "Every project includes discovery and scoping, solution design, build and configuration, thorough testing, deployment to your live environment, and team training so you're confident using the tools. We don't just hand over code — we make sure it's working for your business.",
  },
  {
    question: "Do you offer monthly retainers?",
    answer:
      "Yes. After your project is live, you can opt into a monthly retainer for ongoing monitoring, performance optimisation, content updates, and priority support. Retainer pricing is scoped based on the complexity of your setup — typically starting at $500/month.",
  },
  {
    question: "Can I start small and upgrade?",
    answer:
      "Absolutely. Our modular approach lets you begin with a Starter AI engagement and expand into Growth or Scale as you see results. Many clients start with one chatbot, prove the ROI, then add voice agents, workflows, and custom assistants over time.",
  },
  {
    question: "What if I'm not happy?",
    answer:
      "We stand behind our work. Every project includes a revision cycle during testing, and we offer a 30-day post-launch guarantee — if something isn't working as scoped, we'll fix it at no additional cost. Your satisfaction is our priority.",
  },
  {
    question: "Do you work with my existing tools?",
    answer:
      "Almost certainly. We integrate with most major CRMs (HubSpot, Salesforce, Pipedrive, Zoho), email platforms (Mailchimp, ActiveCampaign), scheduling tools (Calendly, Acuity), and communication platforms (Slack, Teams). If you use something custom or niche, our Scale AI tier includes custom API integrations.",
  },
];
