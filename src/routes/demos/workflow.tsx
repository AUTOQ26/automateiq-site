import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";

export const Route = createFileRoute("/demos/workflow")({
  component: WorkflowDemo,
});

interface WorkflowStep {
  id: number;
  name: string;
  tool: string;
  status: "success";
  duration_ms: number;
}

interface WorkflowResult {
  steps: WorkflowStep[];
  total_duration_ms: number;
}

const stepUI: Record<number, { icon: string; color: string; description: string }> = {
  1: {
    icon: "📝",
    color: "bg-blue-500",
    description:
      "A potential customer submits a contact form on your website with their name, email, company, and service interest.",
  },
  2: {
    icon: "📥",
    color: "bg-orange-500",
    description:
      "The lead is automatically added to your CRM with all form fields mapped. A deal stage is set and an owner is assigned.",
  },
  3: {
    icon: "🔔",
    color: "bg-purple-500",
    description:
      "Your sales channel gets an instant notification with the lead's name, company, and a link to the CRM record.",
  },
  4: {
    icon: "✉️",
    color: "bg-green-500",
    description:
      "A personalized welcome email is sent to the lead within 30 seconds, thanking them and setting expectations for next steps.",
  },
  5: {
    icon: "📋",
    color: "bg-pink-500",
    description:
      "A follow-up task is created in your project management tool and assigned to the appropriate team member with a due date.",
  },
  6: {
    icon: "📊",
    color: "bg-teal-500",
    description:
      "A master tracking spreadsheet is updated with the new lead data for weekly reporting and pipeline visibility.",
  },
};

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

function WorkflowDemo() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [steps, setSteps] = useState<WorkflowStep[]>([]);
  const [totalDurationMs, setTotalDurationMs] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRun = useCallback(async () => {
    setActiveStep(-1);
    setSteps([]);
    setTotalDurationMs(null);
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/workflow", { method: "POST" });
      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }
      const data: WorkflowResult = await res.json();
      setSteps(data.steps);
      setTotalDurationMs(data.total_duration_ms);

      // Animate through steps one by one with a small staggered delay
      for (let i = 0; i < data.steps.length; i++) {
        setActiveStep(i);
        if (i < data.steps.length - 1) {
          await new Promise((r) => setTimeout(r, 350));
        }
      }
      // Keep final step highlighted for 2s then reset button state
      await new Promise((r) => setTimeout(r, 2000));
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isAnimating = isLoading || activeStep >= 0;
  const hasResults = steps.length > 0;

  return (
    <main className="flex-1 bg-gray-50">
      {/* Page header */}
      <section className="bg-slate-950 px-6 pb-16 pt-28 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Interactive Demo
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Workflow Automation Showcase
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Watch a 6-step automation run in seconds — the kind of workflow that
          saves your team hours of manual work every week.
        </p>
      </section>

      {/* Flow diagram */}
      <section className="mx-auto -mt-10 max-w-4xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Lead Capture → CRM Automation
              </p>
              <p className="text-xs text-gray-500">
                Triggers when a new form submission is received
              </p>
            </div>
            <button
              onClick={handleRun}
              disabled={isAnimating}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="h-4 w-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
              {isLoading
                ? "Running..."
                : isAnimating
                  ? "Running..."
                  : "Run Automation"}
            </button>
          </div>

          {/* Flow visualization */}
          <div className="p-8">
            {error && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700">
                {error}
                <button
                  onClick={handleRun}
                  className="ml-3 font-semibold underline hover:no-underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Desktop flow — horizontal pipeline */}
            <div className="hidden md:block">
              <div className="flex items-start justify-between gap-1">
                {stepUIDefs.map((def, i) => {
                  const apiStep = hasResults ? steps[i] : null;
                  const isActive = i <= activeStep;
                  const ui = stepUI[def.id];
                  return (
                    <div key={def.id} className="flex flex-col items-center flex-1">
                      {/* Node */}
                      <div
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-md transition-all duration-500 ${
                          isActive
                            ? `${ui.color} scale-110 shadow-lg ring-4 ring-offset-2 ${ui.color.replace("bg-", "ring-").replace("-500", "-300")}`
                            : "bg-gray-200"
                        }`}
                      >
                        {ui.icon}
                      </div>
                      {/* Connector line */}
                      {i < stepUIDefs.length - 1 && (
                        <div className="relative h-1 w-full mt-6">
                          <div className="absolute inset-0 rounded-full bg-gray-200" />
                          <div
                            className="absolute inset-0 rounded-full bg-indigo-500 transition-all duration-700 ease-in-out"
                            style={{
                              width:
                                i < activeStep
                                  ? "100%"
                                  : i === activeStep
                                    ? "50%"
                                    : "0%",
                            }}
                          />
                          {/* Arrow */}
                          <div
                            className={`absolute -right-1 top-1/2 -translate-y-1/2 transition-all duration-300 ${
                              i < activeStep ? "text-indigo-500" : "text-gray-300"
                            }`}
                          >
                            <svg
                              className="h-4 w-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M5 12h14M13 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      )}
                      {/* Label */}
                      <div className="mt-3 text-center">
                        <p
                          className={`text-xs font-semibold transition-colors duration-300 ${
                            isActive ? "text-gray-900" : "text-gray-400"
                          }`}
                        >
                          {def.name}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          {def.tool}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile flow — vertical */}
            <div className="md:hidden space-y-0">
              {stepUIDefs.map((def, i) => {
                const isActive = i <= activeStep;
                const ui = stepUI[def.id];
                return (
                  <div key={def.id} className="flex items-center gap-4">
                    {/* Vertical line + node */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`z-10 flex h-12 w-12 items-center justify-center rounded-xl text-xl shadow-sm transition-all duration-500 ${
                          isActive
                            ? `${ui.color} scale-110 shadow-md`
                            : "bg-gray-200"
                        }`}
                      >
                        {ui.icon}
                      </div>
                      {i < stepUIDefs.length - 1 && (
                        <div className="relative w-0.5 h-12 my-1">
                          <div className="absolute inset-0 bg-gray-200" />
                          <div
                            className="absolute inset-0 bg-indigo-500 transition-all duration-700 ease-in-out origin-top"
                            style={{
                              transform: i < activeStep ? "scaleY(1)" : "scaleY(0)",
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <div className="pb-4">
                      <p
                        className={`text-sm font-semibold transition-colors duration-300 ${
                          isActive ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {def.name}
                      </p>
                      <p className="text-xs text-gray-400">{def.tool}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step detail panel */}
          <div className="border-t border-gray-100 bg-gray-50 px-6 py-5">
            {isLoading && activeStep === -1 ? (
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <svg
                  className="h-5 w-5 animate-spin text-indigo-500"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Running automation pipeline...
              </div>
            ) : activeStep >= 0 && hasResults && steps[activeStep] ? (
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl ${stepUI[steps[activeStep].id].color}`}
                >
                  {stepUI[steps[activeStep].id].icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Step {steps[activeStep].id}: {steps[activeStep].name}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {stepUI[steps[activeStep].id].description}
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <p className="text-xs font-medium text-indigo-600">
                      Via {steps[activeStep].tool}
                    </p>
                    <span className="text-xs text-gray-400">•</span>
                    <p className="text-xs font-medium text-emerald-600">
                      Completed in {formatDuration(steps[activeStep].duration_ms)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center">
                Click{" "}
                <span className="font-semibold text-gray-500">
                  "Run Automation"
                </span>{" "}
                to see the workflow execute step by step
              </p>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              value: hasResults ? String(steps.length) : "6",
              label: "Tools Connected",
            },
            {
              value:
                totalDurationMs !== null
                  ? formatDuration(totalDurationMs)
                  : "~3s",
              label: "Total Runtime",
            },
            { value: "15+ hrs", label: "Saved Per Week" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm"
            >
              <p className="text-3xl font-extrabold text-indigo-600">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-20 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            Ready to automate your workflows?
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            We map, build, and maintain multi-step automations that connect all
            your tools — so your team can focus on high-value work.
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

// Step definitions for the flow diagram (used for labels/tools in the UI grid).
// The API returns the real steps; these mirror the same order for the grid layout.
const stepUIDefs = [
  { id: 1, name: "Lead Captured", tool: "Typeform" },
  { id: 2, name: "CRM Updated", tool: "HubSpot" },
  { id: 3, name: "Team Notified", tool: "Slack" },
  { id: 4, name: "Welcome Email", tool: "SendGrid" },
  { id: 5, name: "Task Created", tool: "ClickUp" },
  { id: 6, name: "Dashboard Synced", tool: "Google Sheets" },
];
