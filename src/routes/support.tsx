import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { sql, hasDb } from "~/db";

/* ── Types ── */

interface TicketData {
  name: string;
  email: string;
  subject: string;
  description: string;
  priority: string;
}

/* ── Server function ── */

const submitTicket = createServerFn()
  .validator((data: unknown) => {
    if (typeof data !== "object" || !data) throw new Error("Invalid data");
    const d = data as TicketData;
    if (!d.name || !d.email || !d.subject) throw new Error("Name, email, and subject are required");
    return d;
  })
  .handler(async ({ data }) => {
    if (!hasDb()) {
      return { success: false, noDb: true, message: "Database not configured — your ticket was not saved. Please email us directly." };
    }
    try {
      await sql`
        INSERT INTO support_tickets (name, email, subject, description, priority, status)
        VALUES (${data.name.trim()}, ${data.email.trim()}, ${data.subject.trim()}, ${(data.description || "").trim()}, ${data.priority || "normal"}, 'open')
      `;
      return { success: true, message: "Support request submitted! We'll get back to you within 24 hours (usually sooner)." };
    } catch (err) {
      console.error("Failed to save ticket:", err);
      return { success: false, message: "Something went wrong. Please email us directly at hello@automateiq.com." };
    }
  });

/* ── Route ── */

export const Route = createFileRoute("/support")({
  component: SupportPage,
});

/* ── FAQs ── */

const FAQS = [
  {
    q: "How do I request changes to my automation?",
    a: "Submit a support request below or email us at hello@automateiq.com with the details. For minor tweaks, we typically turn them around within 24–48 hours. Bigger changes will be scoped and scheduled.",
  },
  {
    q: "What's your typical response time?",
    a: "We respond to all support requests within 24 hours. For clients on our Growth or Scale plans, priority support means responses within 4 business hours. Urgent issues (something is broken/down) get immediate attention.",
  },
  {
    q: "How do I add more automations to my plan?",
    a: "Just reach out! We'll scope the new automation, provide a quote, and add it to your roadmap. Existing clients get priority scheduling — no need for a new discovery call.",
  },
  {
    q: "What if something breaks?",
    a: "We monitor all automations proactively, but if you notice an issue, submit an urgent support request below or call your dedicated support line (provided during onboarding). We fix critical issues same-day.",
  },
  {
    q: "Do you offer training for my team?",
    a: "Yes! We offer staff training workshops as part of our services. Whether it's teaching your team to use the chatbot dashboard, understand automation triggers, or get comfortable with AI tools — we've got you covered.",
  },
  {
    q: "Can I cancel or change my plan?",
    a: "Absolutely. We don't believe in lock-in contracts. You can upgrade, downgrade, or cancel anytime with 30 days notice. Any prepaid services will be honored.",
  },
  {
    q: "How do I access my automation dashboard?",
    a: "During onboarding, we'll set you up with access to your dashboard where you can monitor chatbot conversations, view automation logs, and track performance metrics. Forgot your access? Submit a ticket below.",
  },
  {
    q: "What if I need help outside business hours?",
    a: "For Scale plan clients, we offer 24/7 support. For other plans, we respond during business hours (9am–6pm, your time zone). Urgent automated monitoring alerts are handled around the clock for all plans.",
  },
];

/* ── Component ── */

function SupportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState("");
  const [noDb, setNoDb] = useState(false);
  const [form, setForm] = useState<TicketData>({
    name: "",
    email: "",
    subject: "",
    description: "",
    priority: "normal",
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await submitTicket({ data: form });
      if (result.noDb) setNoDb(true);
      setResultMessage(result.message);
      setSubmitted(true);
    } catch {
      setResultMessage("Something went wrong. Please try again or email us.");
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
          <h2 className="text-3xl font-bold text-gray-900">Request Submitted!</h2>
          <p className="mt-4 text-lg text-gray-600">{resultMessage}</p>
          {noDb && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 inline-block text-left">
              ⚠️ Our ticket system isn't connected to a database yet. Please also email{" "}
              <a href="mailto:hello@automateiq.com" className="underline font-medium">hello@automateiq.com</a>{" "}
              with your request to make sure we see it.
            </div>
          )}
          <div className="mt-8">
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", description: "", priority: "normal" }); }}
              className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500 font-medium"
            >
              Submit another request
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Support
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How Can We Help?
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            We're here to make sure your automations run smoothly. Reach out anytime.
          </p>
        </div>

        {/* Contact methods */}
        <div className="grid gap-6 sm:grid-cols-2 mb-16">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Email Us</h3>
            <p className="mt-1 text-sm text-gray-500">We respond within 24 hours.</p>
            <a
              href="mailto:hello@automateiq.com"
              className="mt-3 inline-block text-indigo-600 font-medium hover:underline"
            >
              hello@automateiq.com
            </a>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Schedule a Call</h3>
            <p className="mt-1 text-sm text-gray-500">Book a time that works for you.</p>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-indigo-600 font-medium hover:underline"
            >
              Book on Calendly →
            </a>
          </div>
        </div>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <svg
                    className={`h-5 w-5 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Support form */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Submit a Support Request</h2>
          <p className="text-sm text-gray-500 mb-6">
            Fill out the form below and we'll get back to you promptly.
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="Brief description of your issue"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                placeholder="Please describe the issue or request in detail. Include any relevant URLs, screenshots, or steps to reproduce."
              />
            </div>
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="block w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="low">Low — General question, no urgency</option>
                <option value="normal">Normal — Need help, not blocking work</option>
                <option value="high">High — Blocking a task, need soon</option>
                <option value="urgent">Urgent — Something is broken/down</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 transition-all"
            >
              {submitting ? "Submitting..." : "Submit Support Request"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
