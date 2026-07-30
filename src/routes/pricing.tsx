import { createFileRoute } from "@tanstack/react-router";
import { CheckIcon } from "~/components/Icons";
import { pricingTiers, faqData } from "~/data/pricing";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

function PricingPage() {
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
            Simple,{" "}
            <span className="gradient-text">Transparent Pricing</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            Every engagement is project-based with clear deliverables and a fixed
            scope. Optional monthly retainers keep your automations running at
            peak performance — no surprises, no hidden fees.
          </p>
        </div>
      </section>

      {/* ═══════════════ PRICING TIERS (EXPANDED) ═══════════════ */}
      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="grid gap-8 lg:grid-cols-3">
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

                {/* Meta badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {tier.timeline}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                    {tier.idealFor}
                  </span>
                </div>

                {/* What's included (extended) */}
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    What's Included
                  </p>
                  <ul className="space-y-2.5">
                    {tier.extendedDetails.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sm text-gray-600">
                        <CheckIcon />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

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
                    {tier.ctaLabel ?? "Book a Call"}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="bg-gray-50 px-6 py-20 sm:py-28">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-14 max-w-3xl divide-y divide-gray-200">
            {faqData.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between text-left text-lg font-semibold text-gray-900 hover:text-indigo-600 transition-colors">
                  {faq.question}
                  <svg
                    className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </summary>
                <p className="mt-3 pr-8 text-base leading-relaxed text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="bg-slate-950 px-6 py-20 sm:py-28">
        <div className="section-container relative">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Not Sure Which Plan Fits?
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Book a free discovery call. We'll learn about your business,
              recommend the right starting point, and map out a plan that fits
              your goals and budget.
            </p>
            <div className="mt-10">
              <a href="#contact" className="btn-primary">
                Book a Discovery Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form (same as homepage) */}
      <section id="contact" className="bg-slate-950 px-6 pb-20 sm:pb-28">
        <div className="section-container relative">
          <div className="mx-auto max-w-lg">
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
