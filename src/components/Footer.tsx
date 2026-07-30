export function Footer() {
  const services = [
    "AI Chatbots",
    "AI Voice Agents",
    "Workflow Automation",
    "Custom AI Assistants",
    "Sales & Support Automation",
    "AI Content Generation",
    "AI Consulting & ROI Analysis",
    "Staff AI Training",
  ];

  const company = [
    { label: "Pricing", href: "/pricing" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Our Process", href: "/proposal" },
    { label: "Book a Call", href: "/#contact" },
  ];

  const supportLinks = [
    { label: "Support", href: "/support" },
    { label: "Client Onboarding", href: "/onboarding" },
  ];

  return (
    <footer className="border-t border-gray-100 bg-slate-950 py-16">
      <div className="section-container">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Brand */}
          <div>
            <a href="/" className="text-xl font-bold tracking-tight text-white">
              Automate<span className="text-indigo-400">IQ</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
              AI automation that grows your business. We help SMBs save time,
              reduce costs, and close more leads — without hiring more staff.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Services
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-400">
              {services.map((s) => (
                <li key={s}>
                  <a href="/#services" className="transition-colors hover:text-white">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {company.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Client Hub
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Get in Touch
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/#contact" className="transition-colors hover:text-white">
                  Book a Discovery Call
                </a>
              </li>
              <li>
                <a href="mailto:hello@automateiq.com" className="transition-colors hover:text-white">
                  hello@automateiq.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} AutomateIQ. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
