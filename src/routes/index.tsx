import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ContactForm } from "~/components/ContactForm";
import {
  ChatbotIcon,
  VoiceIcon,
  WorkflowIcon,
  AssistantIcon,
  AutomationIcon,
  ContentIcon,
  ConsultingIcon,
  TrainingIcon,
  WebIcon,
  SupportIcon,
  CheckIcon,
} from "~/components/Icons";
import { pricingTiers } from "~/data/pricing";

export const Route = createFileRoute("/")({
  component: Home,
});

/* ── Service data ── */

const servicesData = [
  {
    icon: ChatbotIcon,
    title: "AI Chatbots",
    description:
      "Answer FAQs, qualify leads, and book appointments 24/7 — so you never miss an opportunity.",
  },
  {
    icon: VoiceIcon,
    title: "AI Voice Agents",
    description:
      "Handle inbound phone calls and schedule meetings automatically, just like a real receptionist.",
  },
  {
    icon: WorkflowIcon,
    title: "Workflow Automation",
    description:
      "Connect your tools with n8n, Make, and Zapier to eliminate repetitive manual work.",
  },
  {
    icon: AssistantIcon,
    title: "Custom AI Assistants",
    description:
      "AI trained on your documents, policies, and knowledge base to answer any question instantly.",
  },
  {
    icon: AutomationIcon,
    title: "Sales & Support Automation",
    description:
      "Automate follow-ups, lead routing, and customer support so your team can focus on closing.",
  },
  {
    icon: ContentIcon,
    title: "AI Content Generation",
    description:
      "Blog posts, social media, and email campaigns — created by AI, reviewed by you.",
  },
  {
    icon: ConsultingIcon,
    title: "AI Consulting & ROI Analysis",
    description:
      "We identify your highest-impact automation opportunities and calculate exactly how much you'll save.",
  },
  {
    icon: TrainingIcon,
    title: "Staff AI Training",
    description:
      "Workshops and hands-on training to get your team comfortable and productive with AI tools.",
  },
  {
    icon: WebIcon,
    title: "Website Design & Optimisation",
    description:
      "Modern, conversion-focused websites with AI features built in from day one.",
  },
  {
    icon: SupportIcon,
    title: "Ongoing Support & Optimisation",
    description:
      "Monthly retainers to continuously monitor, tune, and improve your AI systems.",
  },
];

const demosData = [
  {
    title: "AI Chatbot Demo",
    description: "Try a live chatbot that qualifies leads and books meetings.",
    badge: "Live Demo",
    badgeClass: "bg-green-100 text-green-700",
    href: "/demos/chatbot",
  },
  {
    title: "Voice Agent Sample",
    description: "Hear how our AI handles a real inbound sales call.",
    badge: "Live Demo",
    badgeClass: "bg-green-100 text-green-700",
    href: "/demos/voice-agent",
  },
  {
    title: "Workflow Automation Showcase",
    description: "Watch a multi-step automation save hours of manual work.",
    badge: "Live Demo",
    badgeClass: "bg-green-100 text-green-700",
    href: "/demos/workflow",
  },
  {
    title: "Custom AI Assistant Example",
    description: "Ask a document-trained AI anything about a sample business.",
    badge: "Live Demo",
    badgeClass: "bg-green-100 text-green-700",
    href: "/demos/assistant",
  },
];

/* ── Home component ── */

function Home() {
  return (
    <main className="flex-1">
      {/* ═══════════════ 1. HERO ═══════════════ */}
      <section className="relative overflow-hidden bg-slate-950 px-6 pb-24 pt-32 sm:pb-32 sm:pt-40">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[120px]" />
          <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
            </span>
            AI Automation & Digital Growth Agency
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            AI Automation{" "}
            <span className="gradient-text">That Grows Your Business</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            Save 20+ hours a week. Respond to every lead instantly. Reduce admin
            costs. Close more deals —{" "}
            <span className="text-gray-300">without hiring more staff.</span>
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="#contact" className="btn-primary">
              Book a Discovery Call
            </a>
            <a href="#demos" className="btn-secondary">
              See Live Demos
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>No long-term lock-in</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Results in weeks, not months</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Built for SMBs</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ 2. SERVICES ═══════════════ */}
      <section id="services" className="bg-white px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              AI-Powered Services for Every Stage of Growth
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              From your first chatbot to full-scale AI operations, we build
              solutions that deliver real business outcomes — not tech demos.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((svc) => (
              <div key={svc.title} className="card group">
                <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <svc.icon />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {svc.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {svc.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="#contact" className="btn-primary">
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════ 3. DEMO SHOWCASE ═══════════════ */}
      <section id="demos" className="bg-gray-50 px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Interactive Demos
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              See AI in Action
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Experience our solutions firsthand. Each demo shows a real-world
              automation you can try right now.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demosData.map((demo) => (
              <div
                key={demo.title}
                className="card flex flex-col text-center"
              >
                <span
                  className={`mb-4 self-center rounded-full px-3 py-1 text-xs font-semibold ${demo.badgeClass}`}
                >
                  {demo.badge}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {demo.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-gray-500">
                  {demo.description}
                </p>
                <a
                  href={demo.href}
                  className="inline-block rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-indigo-300 hover:text-indigo-600"
                >
                  Try It →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ 4. PRICING ═══════════════ */}
      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Simple, Transparent Plans
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Every engagement starts with a discovery call to scope the right
              solution. Pricing is project-based with optional monthly retainers.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-shadow hover:shadow-lg ${
                  tier.highlight
                    ? "border-indigo-200 bg-white shadow-xl shadow-indigo-100/50 ring-1 ring-indigo-600/10"
                    : "border-gray-100 bg-white shadow-sm"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}

                <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                <p className="mt-2 text-sm text-gray-500">{tier.description}</p>

                <div className="mt-6">
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${tier.price}
                  </span>
                  {tier.name !== "Scale AI" && (
                    <span className="ml-1 text-gray-500">/project</span>
                  )}
                  {tier.name === "Scale AI" && (
                    <span className="ml-1 text-gray-500">+ /project</span>
                  )}
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                      <CheckIcon />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {tier.paymentLink && (
                    <a
                      href={tier.paymentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-all ${
                        tier.highlight
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700"
                          : "bg-gray-900 text-white shadow-sm hover:bg-gray-800"
                      }`}
                    >
                      Buy Now
                    </a>
                  )}
                  <a
                    href="#contact"
                    className={`flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-all ${
                      tier.highlight
                        ? "border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                        : "border-2 border-gray-200 text-gray-700 hover:border-indigo-300 hover:text-indigo-600"
                    }`}
                  >
                    Book a Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ 5. CONTACT ═══════════════ */}
      <section id="contact" className="bg-slate-950 px-6 py-20 sm:py-28">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" />

        <div className="section-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Let's Talk
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Automate Your Business?
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Book a free 30-minute discovery call. We'll learn about your
              business, identify quick wins, and map out a plan that fits your
              goals and budget.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-lg">
            <ContactForm />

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
