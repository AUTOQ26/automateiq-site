import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "AutomateIQ — AI Automation & Digital Growth Agency for SMBs",
      },
      {
        name: "description",
        content:
          "AI automation that grows your business. Save 20+ hours a week, respond to every lead instantly, reduce admin costs, and improve customer service without hiring more staff.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Header />
      <Outlet />
      <Footer />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-white text-gray-900 antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
