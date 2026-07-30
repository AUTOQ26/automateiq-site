import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/demos/workflow")({
  component: WorkflowDemo,
});

interface Step {
  icon: string;
  label: string;
  tool: string;
  color: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: "📝",
    label: "Lead Fills Form",
    tool: "Typeform / Website",
    color: "bg-blue-500",
    description: "A potential customer submits a contact form on your website with their name, email, company, and service interest.",
  },
  {
    icon: "📥",
    label: "CRM Entry Created",
    tool: "HubSpot",
    color: "bg-orange-500",
    description: "The lead is automatically added to your CRM with all form fields mapped. A deal stage is set and an owner is assigned.",
  },
  {
    icon: "🔔",
    label: "Slack Notification",
    tool: "Slack",
    color: "bg-purple-500",
    description: "Your sales channel gets an instant notification with the lead's name, company, and a link to the CRM record.",
  },
  {
    icon: "✉️",
    label: "Welcome Email Sent",
    tool: "SendGrid",
    color: "bg-green-500",
    description: "A personalized welcome email is sent to the lead within 30 seconds, thanking them and setting expectations for next steps.",
  },
  {
    icon: "📋",
    label: "Task Created",
    tool: "ClickUp",
    color: "bg-pink-500",
    description: "A follow-up task is created in your project management tool and assigned to the appropriate team member with a due date.",
  },
  {
    icon: "📊",
    label: "Dashboard Updated",
    tool: "Google Sheets",
    color: "bg-teal-500",
    description: "A master tracking spreadsheet is updated with the new lead data for weekly reporting and pipeline visibility.",
  },
];

function WorkflowDemo() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isAnimating) return;

    let i = 0;
    setActiveStep(i);
    const interval = setInterval(() => {
      i++;
      if (i >= steps.length) {
        clearInterval(interval);
        setTimeout(() => setIsAnimating(false), 2000);
        return;
      }
      setActiveStep(i);
    }, 1200);

    return () => clearInterval(interval);
  }, [isAnimating]);

  const handleRun = () => {
    setActiveStep(-1);
    setIsAnimating(true);
  };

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
          Watch a 6-step automation run in seconds — the kind of workflow that saves your team hours of manual work every week.
        </p>
      </section>

      {/* Flow diagram */}
      <section className="mx-auto -mt-10 max-w-4xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
            <div>
              <p className="text-sm font-semibold text-gray-900">Lead Capture → CRM Automation</p>
              <p className="text-xs text-gray-500">Triggers when a new form submission is received</p>
            </div>
            <button
              onClick={handleRun}
              disabled={isAnimating}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
              {isAnimating ? "Running..." : "Run Automation"}
            </button>
          </div>

          {/* Flow visualization */}
          <div className="p-8">
            {/* Desktop flow — horizontal pipeline */}
            <div className="hidden md:block">
              <div className="flex items-start justify-between gap-1">
                {steps.map((step, i) => (
                  <div key={i} className="flex flex-col items-center flex-1">
                    {/* Node */}
                    <div
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-md transition-all duration-500 ${
                        i <= activeStep
                          ? `${step.color} scale-110 shadow-lg ring-4 ring-offset-2 ${step.color.replace("bg-", "ring-").replace("-500", "-300")}`
                          : "bg-gray-200"
                      }`}
                    >
                      {step.icon}
                    </div>
                    {/* Connector line */}
                    {i < steps.length - 1 && (
                      <div className="relative h-1 w-full mt-6">
                        <div className="absolute inset-0 rounded-full bg-gray-200" />
                        <div
                          className="absolute inset-0 rounded-full bg-indigo-500 transition-all duration-700 ease-in-out"
                          style={{
                            width: i < activeStep ? "100%" : i === activeStep ? "50%" : "0%",
                          }}
                        />
                        {/* Arrow */}
                        <div
                          className={`absolute -right-1 top-1/2 -translate-y-1/2 transition-all duration-300 ${
                            i < activeStep ? "text-indigo-500" : "text-gray-300"
                          }`}
                        >
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    )}
                    {/* Label */}
                    <div className="mt-3 text-center">
                      <p
                        className={`text-xs font-semibold transition-colors duration-300 ${
                          i <= activeStep ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{step.tool}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile flow — vertical */}
            <div className="md:hidden space-y-0">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  {/* Vertical line + node */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`z-10 flex h-12 w-12 items-center justify-center rounded-xl text-xl shadow-sm transition-all duration-500 ${
                        i <= activeStep
                          ? `${step.color} scale-110 shadow-md`
                          : "bg-gray-200"
                      }`}
                    >
                      {step.icon}
                    </div>
                    {i < steps.length - 1 && (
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
                        i <= activeStep ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-gray-400">{step.tool}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step detail panel */}
          <div className="border-t border-gray-100 bg-gray-50 px-6 py-5">
            {activeStep >= 0 && activeStep < steps.length ? (
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl ${steps[activeStep].color}`}
                >
                  {steps[activeStep].icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Step {activeStep + 1}: {steps[activeStep].label}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{steps[activeStep].description}</p>
                  <p className="mt-1 text-xs font-medium text-indigo-600">
                    Via {steps[activeStep].tool}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400 text-center">
                Click <span className="font-semibold text-gray-500">"Run Automation"</span> to see the workflow execute step by step
              </p>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { value: "6", label: "Tools Connected" },
            { value: "4.2s", label: "Total Runtime" },
            { value: "15+ hrs", label: "Saved Per Week" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm"
            >
              <p className="text-3xl font-extrabold text-indigo-600">{stat.value}</p>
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
            We map, build, and maintain multi-step automations that connect all your tools — so your team can focus on high-value work.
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
