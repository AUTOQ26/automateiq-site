import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { sql, hasDb } from "~/db";

/* ── Types ── */

interface OnboardingData {
  company_name: string;
  website: string;
  industry: string;
  company_size: string;
  current_tools: string;
  pain_point_1: string;
  pain_point_2: string;
  pain_point_3: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  deadlines: string;
}

/* ── Server function ── */

const submitOnboarding = createServerFn()
  .validator((data: unknown) => {
    if (typeof data !== "object" || !data) throw new Error("Invalid data");
    return data as OnboardingData;
  })
  .handler(async ({ data }) => {
    if (!hasDb()) {
      return { success: false, noDb: true, message: "Database not configured — your responses were not saved. Please contact us directly." };
    }
    try {
      await sql`
        INSERT INTO onboarding (
          company_name, website, industry, company_size,
          current_tools, pain_point_1, pain_point_2, pain_point_3,
          contact_name, contact_email, contact_phone, deadlines
        ) VALUES (
          ${data.company_name || ""}, ${data.website || ""}, ${data.industry || ""}, ${data.company_size || ""},
          ${data.current_tools || ""}, ${data.pain_point_1 || ""}, ${data.pain_point_2 || ""}, ${data.pain_point_3 || ""},
          ${data.contact_name || ""}, ${data.contact_email || ""}, ${data.contact_phone || ""}, ${data.deadlines || ""}
        )
      `;
      return { success: true, message: "Onboarding form submitted successfully! We'll review your responses and reach out shortly." };
    } catch (err) {
      console.error("Failed to save onboarding:", err);
      return { success: false, message: "Something went wrong saving your responses. Please try again or contact us directly." };
    }
  });

/* ── Route ── */

export const Route = createFileRoute("/onboarding")({
  component: OnboardingPage,
});

/* ── Component ── */

function OnboardingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState("");
  const [noDb, setNoDb] = useState(false);
  const [form, setForm] = useState<OnboardingData>({
    company_name: "",
    website: "",
    industry: "",
    company_size: "",
    current_tools: "",
    pain_point_1: "",
    pain_point_2: "",
    pain_point_3: "",
    contact_name: "",
    contact_email: "",
    contact_phone: "",
    deadlines: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await submitOnboarding({ data: form });
      if (result.noDb) setNoDb(true);
      setResultMessage(result.message);
      setSubmitted(true);
    } catch {
      setResultMessage("Something went wrong. Please try again.");
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <main className="min-h-[80vh] bg-white px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome to AutomateIQ! 🎉</h2>
          <p className="mt-4 text-lg text-gray-600">
            {resultMessage}
          </p>
          {noDb && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 inline-block text-left">
              ⚠️ Our database isn't configured yet, but don't worry — we've received your intent. Please also email us at{" "}
              <a href="mailto:hello@automateiq.com" className="underline font-medium">hello@automateiq.com</a> with your details.
            </div>
          )}
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">What happens next?</h3>
            <ol className="mx-auto max-w-md space-y-3 text-left text-sm text-gray-600">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">1</span>
                <span>We'll review your onboarding questionnaire within 1 business day.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">2</span>
                <span>We'll reach out to schedule your <strong>kickoff call</strong> — a 45-minute session to align on priorities and timeline.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">3</span>
                <span>We begin building your first automation within the first week.</span>
              </li>
            </ol>
          </div>
          <div className="mt-10">
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:-translate-y-0.5"
            >
              Book Your Kickoff Call →
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Client Onboarding
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Welcome to AutomateIQ! Let's Get Started.
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            We're excited to work with you. Please fill out this quick questionnaire so we can hit the ground running. It takes about 5 minutes.
          </p>
        </div>

        {/* What to expect */}
        <div className="mb-10 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
          <h3 className="font-semibold text-indigo-900 mb-3">What to Expect</h3>
          <ul className="space-y-2 text-sm text-indigo-800">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-indigo-500">✓</span>
              <span>After you submit this form, we'll review your responses within 1 business day.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-indigo-500">✓</span>
              <span>We'll schedule a 45-minute kickoff call to align on priorities, timeline, and next steps.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-indigo-500">✓</span>
              <span>Your first automation goes live within the first week. We move fast!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-indigo-500">✓</span>
              <span>You'll have a dedicated Slack channel or email thread for ongoing communication.</span>
            </li>
          </ul>
        </div>

        {/* Questionnaire form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company details */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Company Details</h2>
            <p className="text-sm text-gray-500 mb-6">Tell us about your business.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  required
                  value={form.company_name}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">
                  Website
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                  Industry
                </label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  value={form.industry}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="e.g. Healthcare, Real Estate, E-commerce"
                />
              </div>
              <div>
                <label htmlFor="company_size" className="block text-sm font-medium text-gray-700 mb-1">
                  Company Size
                </label>
                <select
                  id="company_size"
                  name="company_size"
                  value={form.company_size}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="">Select...</option>
                  <option value="1-5">1–5 employees</option>
                  <option value="6-20">6–20 employees</option>
                  <option value="21-50">21–50 employees</option>
                  <option value="51-200">51–200 employees</option>
                  <option value="200+">200+ employees</option>
                </select>
              </div>
            </div>
          </section>

          {/* Current tools */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Current Tools & Software</h2>
            <p className="text-sm text-gray-500 mb-6">What tools does your team use today?</p>
            <div>
              <label htmlFor="current_tools" className="block text-sm font-medium text-gray-700 mb-1">
                List the tools, CRMs, and software you currently use
              </label>
              <textarea
                id="current_tools"
                name="current_tools"
                rows={3}
                value={form.current_tools}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="e.g. Salesforce, HubSpot, Gmail, Slack, QuickBooks, Excel spreadsheets..."
              />
            </div>
          </section>

          {/* Pain points */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Top Automation Priorities</h2>
            <p className="text-sm text-gray-500 mb-6">What do you want automated first? List your top 3 pain points.</p>
            <div className="space-y-5">
              <div>
                <label htmlFor="pain_point_1" className="block text-sm font-medium text-gray-700 mb-1">
                  Priority #1 — Biggest pain point
                </label>
                <textarea
                  id="pain_point_1"
                  name="pain_point_1"
                  required
                  rows={2}
                  value={form.pain_point_1}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="e.g. We spend 10+ hours/week manually responding to customer inquiries and want a chatbot to handle FAQs and lead qualification."
                />
              </div>
              <div>
                <label htmlFor="pain_point_2" className="block text-sm font-medium text-gray-700 mb-1">
                  Priority #2
                </label>
                <textarea
                  id="pain_point_2"
                  name="pain_point_2"
                  rows={2}
                  value={form.pain_point_2}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Describe your second automation priority..."
                />
              </div>
              <div>
                <label htmlFor="pain_point_3" className="block text-sm font-medium text-gray-700 mb-1">
                  Priority #3
                </label>
                <textarea
                  id="pain_point_3"
                  name="pain_point_3"
                  rows={2}
                  value={form.pain_point_3}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Describe your third automation priority..."
                />
              </div>
            </div>
          </section>

          {/* Point of contact */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Main Point of Contact</h2>
            <p className="text-sm text-gray-500 mb-6">Who should we coordinate with?</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Name
                </label>
                <input
                  type="text"
                  id="contact_name"
                  name="contact_name"
                  required
                  value={form.contact_name}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label htmlFor="contact_email" className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  id="contact_email"
                  name="contact_email"
                  required
                  value={form.contact_email}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="jane@company.com"
                />
              </div>
              <div>
                <label htmlFor="contact_phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  id="contact_phone"
                  name="contact_phone"
                  value={form.contact_phone}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
          </section>

          {/* Deadlines */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Timeline & Deadlines</h2>
            <p className="text-sm text-gray-500 mb-6">Any time-sensitive needs we should know about?</p>
            <div>
              <label htmlFor="deadlines" className="block text-sm font-medium text-gray-700 mb-1">
                Key dates, deadlines, or timing constraints
              </label>
              <textarea
                id="deadlines"
                name="deadlines"
                rows={3}
                value={form.deadlines}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="e.g. We're launching a new product in 3 weeks and need a chatbot live by then. Or: No rush — just exploring options for Q4."
              />
            </div>
          </section>

          {/* Submit */}
          <div className="flex flex-col items-center gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="w-full max-w-md rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 hover:-translate-y-0.5 disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Onboarding Form"}
            </button>
            <p className="text-sm text-gray-400">
              Prefer to skip the form?{" "}
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500"
              >
                Book a kickoff call directly →
              </a>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
