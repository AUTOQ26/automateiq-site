import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/case-studies")({
  component: CaseStudiesPage,
});

interface CaseStudy {
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  services: string[];
  results: { label: string; value: string }[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
}

const caseStudies: CaseStudy[] = [
  {
    client: "GreenLeaf Landscaping",
    industry: "Home Services",
    challenge:
      "GreenLeaf was losing 30% of inbound leads because calls and web inquiries after 5pm went unanswered until the next morning — by which time many homeowners had already booked a competitor.",
    solution:
      "We deployed an AI chatbot on their website to qualify leads and book estimates 24/7, plus an AI voice agent to handle after-hours calls. Both systems sync directly with their CRM so the team wakes up to a full pipeline every morning.",
    services: ["AI Chatbot", "AI Voice Agent", "CRM Integration"],
    results: [
      { label: "More Booked Estimates", value: "47%" },
      { label: "After-Hours Leads Captured", value: "100%" },
      { label: "Hours Saved per Week", value: "22" },
      { label: "Response Time", value: "< 30 sec" },
    ],
    quote:
      "We used to lose business every single evening. Now our AI handles inquiries instantly — even at 11pm on a Saturday. Our booking rate has nearly doubled and the team can focus on the landscaping, not the phone.",
    quoteAuthor: "Mike Torres",
    quoteRole: "Owner, GreenLeaf Landscaping",
  },
  {
    client: "BrightPath Legal",
    industry: "Law Firm",
    challenge:
      "BrightPath's intake team was overwhelmed with repetitive qualification calls — 70% of inbound inquiries didn't meet their practice area criteria. They were spending 35+ hours a week screening leads instead of serving existing clients.",
    solution:
      "We built a custom AI assistant trained on their practice area criteria and intake policies. It pre-qualifies every inbound lead via web chat and phone, routes viable cases to the right attorney, and auto-schedules consultations — all without human screening.",
    services: ["Custom AI Assistant", "AI Voice Agent", "Workflow Automation", "Calendar Integration"],
    results: [
      { label: "Reduction in Screening Time", value: "35 hrs/wk" },
      { label: "Qualified Leads Routed", value: "100%" },
      { label: "Consultation Bookings Up", value: "62%" },
      { label: "Client Satisfaction", value: "4.8/5" },
    ],
    quote:
      "The AI intake system has transformed our firm. Our attorneys now spend their time on billable work instead of screening calls, and the quality of consultations has improved because every lead is properly qualified first.",
    quoteAuthor: "Sarah Chen",
    quoteRole: "Managing Partner, BrightPath Legal",
  },
  {
    client: "Coastal Brew Supply",
    industry: "E-Commerce",
    challenge:
      "Coastal Brew Supply was losing sales to cart abandonment and slow support responses. Their small team couldn't keep up with order status inquiries, product questions, and abandoned cart follow-ups — especially during holiday spikes.",
    solution:
      "We implemented a full sales and support automation stack: an AI chatbot that answers product questions and processes order lookups, automated abandoned cart email sequences, and a workflow that routes complex inquiries to the right team member with full context.",
    services: ["AI Chatbot", "Sales Automation", "Customer Support Automation", "Email Automation"],
    results: [
      { label: "Cart Recovery Rate", value: "28%" },
      { label: "Support Tickets Deflected", value: "73%" },
      { label: "Revenue Recovered", value: "$12K/mo" },
      { label: "Avg. Response Time", value: "< 15 sec" },
    ],
    quote:
      "We were skeptical that AI could handle our niche product questions, but the chatbot knows our entire catalogue. It's honestly better at answering brewing questions than I am — and it never sleeps. Our holiday season was our best ever.",
    quoteAuthor: "Jamie O'Connor",
    quoteRole: "Founder, Coastal Brew Supply",
  },
];

function CaseStudiesPage() {
  return (
    <main className="flex-1">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden bg-slate-950 px-6 pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[120px]" />
          <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Real Results from{" "}
            <span className="gradient-text">AI Automation</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            See how businesses like yours are saving time, closing more leads,
            and scaling operations with AutomateIQ —{" "}
            <span className="text-gray-300">without hiring more staff.</span>
          </p>
          <p className="mt-8 text-xs text-gray-600">
            Based on typical client engagements. Individual results may vary.
          </p>
        </div>
      </section>

      {/* ═══════════════ CASE STUDIES ═══════════════ */}
      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="space-y-20">
            {caseStudies.map((cs, idx) => (
              <article
                key={cs.client}
                className={`grid gap-10 lg:grid-cols-5 lg:gap-16 ${
                  idx === caseStudies.length - 1 ? "" : "pb-20 border-b border-gray-100"
                }`}
              >
                {/* Left: narrative */}
                <div className="lg:col-span-3">
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {cs.industry}
                  </div>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    {cs.client}
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                        The Challenge
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-gray-600">
                        {cs.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                        Our Solution
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-gray-600">
                        {cs.solution}
                      </p>
                    </div>
                  </div>

                  {/* Services used */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cs.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Testimonial */}
                  <blockquote className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
                    <svg className="mb-3 h-6 w-6 text-indigo-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-base leading-relaxed text-gray-700">
                      "{cs.quote}"
                    </p>
                    <footer className="mt-4 border-t border-indigo-100 pt-4">
                      <p className="font-semibold text-gray-900">{cs.quoteAuthor}</p>
                      <p className="text-sm text-gray-500">{cs.quoteRole}</p>
                    </footer>
                  </blockquote>

                  {/* CTA */}
                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 transition-all hover:bg-indigo-700"
                    >
                      Similar challenges? Book a Call
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Right: results card */}
                <div className="lg:col-span-2">
                  <div className="sticky top-24 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-lg shadow-indigo-100/50">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Key Results
                    </h3>
                    <div className="mt-6 grid grid-cols-2 gap-6">
                      {cs.results.map((r) => (
                        <div key={r.label}>
                          <p className="text-3xl font-extrabold text-gray-900">
                            {r.value}
                          </p>
                          <p className="mt-1 text-xs font-medium leading-tight text-gray-500">
                            {r.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section id="contact" className="bg-slate-950 px-6 py-20 sm:py-28">
        <div className="section-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Let's Talk
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to See Results Like These?
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Book a free 30-minute discovery call. We'll learn about your
              business, identify quick wins, and map out a plan that fits your
              goals and budget.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-lg">
            <form
              className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="mt-1.5 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-1.5 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-300">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  className="mt-1.5 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                  What are you looking to automate?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="mt-1.5 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Tell us about your business and goals..."
                />
              </div>
              <button type="submit" className="btn-primary w-full text-center">
                Send Message
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Prefer to skip the form?{" "}
              <a href="https://calendly.com/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-2 hover:text-indigo-300">
                Book directly on Calendly →
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
