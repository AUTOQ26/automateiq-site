import { createFileRoute } from "@tanstack/react-router";
import {
  DiscoverIcon,
  AuditIcon,
  ProposalIcon,
  BuildIcon,
  HandoffIcon,
  OptimiseIcon,
} from "~/components/Icons";

export const Route = createFileRoute("/proposal")({
  component: ProposalPage,
});

const steps = [
  {
    number: "01",
    icon: DiscoverIcon,
    title: "Discovery Call",
    duration: "30 min",
    description:
      "We start with a free, no-obligation call to understand your business, your current challenges, and what you want to achieve. You tell us where the bottlenecks are — we listen and take notes.",
  },
  {
    number: "02",
    icon: AuditIcon,
    title: "Opportunity Audit",
    duration: "2–3 days",
    description:
      "We map your existing workflows, systems, and customer touchpoints to identify the highest-impact automation opportunities. You get a prioritised list ranked by ROI — so you know exactly what to tackle first.",
  },
  {
    number: "03",
    icon: ProposalIcon,
    title: "Proposal & Roadmap",
    duration: "2–3 days",
    description:
      "We deliver a detailed proposal with scope, timeline, pricing, and a phased roadmap. No black boxes — you'll see exactly what we're building, how long it takes, and what it costs before you commit.",
  },
  {
    number: "04",
    icon: BuildIcon,
    title: "Build & Deploy",
    duration: "1–8 weeks",
    description:
      "We build, configure, and test your AI solutions in a staging environment. You review and approve before anything goes live. Once you're happy, we deploy to production with zero disruption to your business.",
  },
  {
    number: "05",
    icon: HandoffIcon,
    title: "Training & Handoff",
    duration: "1–3 days",
    description:
      "We train your team on every tool we've built — how to use it, how to monitor it, and how to get the most out of it. You'll leave with documentation, best practices, and the confidence to run things day-to-day.",
  },
  {
    number: "06",
    icon: OptimiseIcon,
    title: "Ongoing Optimisation",
    duration: "Monthly",
    description:
      "Automation isn't set-and-forget. Our optional monthly retainer includes performance monitoring, tune-ups, content updates, and strategy reviews to make sure your systems keep getting better over time.",
  },
];

const engagementHighlights = [
  { label: "Typical Timeline", value: "1–8 weeks depending on scope" },
  { label: "Communication", value: "Weekly progress updates via Slack or email" },
  { label: "Revisions", value: "One full revision cycle before go-live" },
  { label: "Post-Launch Support", value: "30 days included; extended via retainer" },
  { label: "Deliverables", value: "Live deployment, training, documentation, source code access" },
];

function ProposalPage() {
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
            What to Expect When{" "}
            <span className="gradient-text">You Work With Us</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            From first conversation to live deployment — here's exactly how we
            take you from overwhelmed to automated, step by step.
          </p>
        </div>
      </section>

      {/* ═══════════════ PROCESS TIMELINE ═══════════════ */}
      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={`relative flex gap-6 pb-12 ${
                  idx === steps.length - 1 ? "pb-0" : ""
                }`}
              >
                {/* Timeline connector */}
                {idx < steps.length - 1 && (
                  <div className="absolute left-[27px] top-14 bottom-0 w-px bg-indigo-100" />
                )}

                {/* Step number / icon circle */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/25">
                  <step.icon />
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-xs font-bold tracking-widest text-indigo-500">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500">
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TYPICAL ENGAGEMENT OVERVIEW ═══════════════ */}
      <section className="bg-gray-50 px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
                Engagement Overview
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                What a Typical Project Looks Like
              </h2>
              <p className="mt-4 text-lg text-gray-500">
                Every engagement follows the same proven framework — tailored to
                the size and complexity of your needs.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-gray-100">
                  {engagementHighlights.map((h) => (
                    <tr key={h.label}>
                      <td className="w-1/3 px-6 py-4 font-semibold text-gray-900">
                        {h.label}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{h.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section id="contact" className="bg-slate-950 px-6 py-20 sm:py-28">
        <div className="section-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Book your free discovery call today. In 30 minutes, you'll have a
              clearer picture of what automation can do for your business — and
              a roadmap for getting there.
            </p>
            <div className="mt-10">
              <a href="#contact" className="btn-primary">
                Book Your Discovery Call
              </a>
            </div>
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
