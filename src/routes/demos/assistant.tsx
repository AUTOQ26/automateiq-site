import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/demos/assistant")({
  component: AssistantDemo,
});

interface QA {
  question: string;
  answer: string;
  source: string;
}

const sampleQAs: QA[] = [
  {
    question: "What is Acme Corp's return policy?",
    answer:
      "Acme Corp offers a 30-day money-back guarantee on all products. Returns must be initiated within 30 days of delivery, and items must be in original condition with all packaging included. Refunds are processed within 5–10 business days to the original payment method.",
    source: "Returns & Refunds Policy (Section 2.1)",
  },
  {
    question: "How do I set up two-factor authentication?",
    answer:
      "To enable 2FA, navigate to Settings → Security → Two-Factor Authentication. Click 'Enable', then scan the QR code with your authenticator app (Google Authenticator, Authy, or similar). Enter the 6-digit code to confirm. You'll also receive 10 backup codes — store these in a safe place.",
    source: "Security Guide (Page 14)",
  },
  {
    question: "What are the enterprise plan features?",
    answer:
      "The Enterprise plan includes: unlimited users, SSO/SAML integration, dedicated account manager, 99.99% SLA uptime guarantee, custom API rate limits, advanced audit logging, priority phone & email support, and quarterly business reviews. Pricing starts at $2,500/month with annual billing.",
    source: "Pricing & Plans (Enterprise section)",
  },
  {
    question: "How do I integrate with Salesforce?",
    answer:
      "Acme Corp provides a native Salesforce integration. Go to Integrations → CRM → Salesforce and click 'Connect'. You'll be redirected to Salesforce to authorize access. Once connected, you can sync contacts, deals, and custom objects bi-directionally. Field mapping is configurable under the 'Sync Settings' tab.",
    source: "Integration Docs (Salesforce Connector)",
  },
  {
    question: "What's the onboarding process for new teams?",
    answer:
      "New teams go through a 3-step onboarding: (1) Kickoff call with your dedicated CSM to align on goals and timeline, (2) Technical setup session where we configure SSO, user provisioning, and integrations, (3) Team training workshop — 90 minutes, hands-on, tailored to your workflows. Most teams are fully operational within 2 weeks.",
    source: "Customer Success Playbook (Chapter 3)",
  },
];

const suggestions: string[] = [
  "What is Acme Corp's return policy?",
  "How do I set up two-factor authentication?",
  "What are the enterprise plan features?",
  "How do I integrate with Salesforce?",
  "What's the onboarding process for new teams?",
];

function AssistantDemo() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<QA | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (q?: string) => {
    const searchQuery = (q ?? query).trim().toLowerCase();
    if (!searchQuery) return;

    setIsSearching(true);
    setHasSearched(true);
    setResult(null);

    setTimeout(() => {
      const match = sampleQAs.find(
        (qa) =>
          qa.question.toLowerCase().includes(searchQuery) ||
          searchQuery.includes(qa.question.toLowerCase().split(" ").slice(0, 4).join(" ")) ||
          qa.answer.toLowerCase().includes(searchQuery)
      );
      setResult(match || null);
      setIsSearching(false);
    }, 1000 + Math.random() * 700);
  };

  return (
    <main className="flex-1 bg-gray-50">
      {/* Page header */}
      <section className="bg-slate-950 px-6 pb-16 pt-28 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Interactive Demo
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Custom AI Assistant Example
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Ask questions about a fictional business — and see how our AI assistant pulls answers directly from company documents.
        </p>
      </section>

      {/* Q&A Interface */}
      <section className="mx-auto -mt-10 max-w-3xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Knowledge base header */}
          <div className="border-b border-gray-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white font-bold text-sm">
                AI
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Acme Corp • Knowledge Base Assistant
                </p>
                <p className="text-xs text-indigo-200">
                  Trained on 247 documents, policies, and guides
                </p>
              </div>
            </div>
          </div>

          {/* Search area */}
          <div className="p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <svg
                  className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about Acme Corp's policies, features, or processes..."
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching || !query.trim()}
                className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Ask
              </button>
            </form>

            {/* Suggestions */}
            <div className="mt-4 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    handleSearch(s);
                  }}
                  className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-500 transition-colors hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Results area */}
          <div className="border-t border-gray-100 bg-gray-50 p-6 min-h-[200px]">
            {isSearching && (
              <div className="flex items-center gap-3 py-8">
                <div className="flex items-center gap-1">
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-indigo-400"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-indigo-400"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-indigo-400"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
                <span className="text-sm text-gray-500">Searching knowledge base...</span>
              </div>
            )}

            {!isSearching && result && (
              <div className="rounded-xl border border-indigo-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 text-sm font-bold">
                    AI
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{result.question}</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{result.answer}</p>
                    <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">
                      <svg
                        className="h-4 w-4 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                        />
                      </svg>
                      <span className="text-xs text-gray-400">
                        Source: {result.source}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!isSearching && !result && hasSearched && (
              <div className="py-8 text-center">
                <svg
                  className="mx-auto h-10 w-10 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <p className="mt-3 text-sm font-medium text-gray-500">No matching results found</p>
                <p className="mt-1 text-xs text-gray-400">
                  Try rephrasing your question or pick a suggested query above.
                </p>
              </div>
            )}

            {!isSearching && !hasSearched && (
              <div className="py-8 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                  />
                </svg>
                <p className="mt-3 text-sm font-medium text-gray-400">
                  Ask a question to see the AI assistant in action
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  The assistant is trained on Acme Corp's policies, security guides, pricing docs, and integration manuals.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-20 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            Your business, your knowledge base
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            We train custom AI assistants on your documents, policies, and processes — so your team and customers always get accurate, instant answers.
          </p>
          <a
            href="/#contact"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 transition-all hover:bg-indigo-700"
          >
            Book a Discovery Call →
          </a>
        </div>
      </section>
    </main>
  );
}
