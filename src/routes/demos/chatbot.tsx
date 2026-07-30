import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect, useCallback } from "react";

export const Route = createFileRoute("/demos/chatbot")({
  component: ChatbotDemo,
});

/* ── Types ── */

interface ChatMessage {
  id: number;
  role: "bot" | "user";
  text: string;
}

interface ApiMessage {
  role: "user" | "assistant";
  content: string;
}

/* ── Constants ── */

const WELCOME_MESSAGE: ChatMessage = {
  id: 1,
  role: "bot",
  text: "👋 Hi! I'm the AutomateIQ assistant, demoing live for **GreenLeaf Landscaping**. I qualify leads, answer questions, and book discovery calls — all on autopilot.\n\nWhat brings you here today?",
};

const SUGGESTIONS: string[] = [
  "What can you automate for my business?",
  "How much does it cost?",
  "Tell me about AI chatbots",
  "I need help with customer support",
  "How do I get started?",
];

/* ── API call ── */

async function sendChatMessage(
  messages: ApiMessage[]
): Promise<{ reply: string; error?: string }> {
  const res = await fetch("/api/chatbot", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const data = await res.json();

  if (!res.ok) {
    if (data.reply) return { reply: data.reply, error: data.error };
    throw new Error(data.error || "Something went wrong");
  }

  return { reply: data.reply };
}

/* ── Component ── */

function ChatbotDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const msgIdRef = useRef(2);

  // Auto-scroll when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Build API message array from chat messages
  const buildApiMessages = useCallback(
    (msgs: ChatMessage[]): ApiMessage[] =>
      msgs.map((m) => ({
        role: m.role === "bot" ? ("assistant" as const) : ("user" as const),
        content: m.text,
      })),
    []
  );

  const handleSend = useCallback(
    async (text?: string) => {
      const msg = (text ?? input).trim();
      if (!msg || isLoading) return;

      // Add user message
      const userMsg: ChatMessage = {
        id: msgIdRef.current++,
        role: "user",
        text: msg,
      };
      const updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      setInput("");
      setIsLoading(true);
      setApiError(null);

      try {
        const apiMessages = buildApiMessages(updatedMessages);
        const { reply, error } = await sendChatMessage(apiMessages);

        if (error === "OPENAI_API_KEY not configured") {
          setApiError("api_key_missing");
        } else if (error) {
          setApiError("connection_error");
        }

        const botMsg: ChatMessage = {
          id: msgIdRef.current++,
          role: "bot",
          text: reply,
        };
        setMessages((prev) => [...prev, botMsg]);
      } catch (err: any) {
        const errorMsg: ChatMessage = {
          id: msgIdRef.current++,
          role: "bot",
          text:
            "Sorry, I ran into a technical hiccup. Please try again in a moment!",
        };
        setMessages((prev) => [...prev, errorMsg]);
        setApiError("connection_error");
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, messages, buildApiMessages]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <main className="flex-1 bg-gray-50">
      {/* Page header */}
      <section className="bg-slate-950 px-6 pb-16 pt-28 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Interactive Demo
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          AI Chatbot Demo
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Try our intelligent chatbot. It qualifies leads, answers questions, and
          routes conversations — all in real time.
        </p>
      </section>

      {/* Chat widget */}
      <section className="mx-auto -mt-10 max-w-2xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Chat header */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-indigo-600 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white">
                AI
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  AutomateIQ Assistant
                </p>
                <p className="text-xs text-indigo-200">
                  {isLoading
                    ? "Typing..."
                    : apiError
                      ? "⚠ Limited mode"
                      : "Online • Live AI"}
                </p>
              </div>
            </div>
            {/* Powered by AI badge */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-indigo-100">
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Powered by AI
            </span>
          </div>

          {/* API key missing banner */}
          {apiError === "api_key_missing" && (
            <div className="border-b border-amber-200 bg-amber-50 px-5 py-3">
              <p className="text-sm text-amber-800">
                <span className="font-semibold">⚠ Demo mode:</span> The OpenAI
                API key hasn't been configured yet. The chatbot is showing preview
                responses. Add{" "}
                <code className="rounded bg-amber-100 px-1 text-xs font-mono">
                  OPENAI_API_KEY
                </code>{" "}
                to the environment to enable full AI conversations.
              </p>
            </div>
          )}

          {/* Messages area */}
          <div className="h-96 overflow-y-auto bg-gray-50 p-5 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-md"
                      : "bg-white text-gray-700 border border-gray-200 rounded-bl-md shadow-sm"
                  }`}
                >
                  {msg.text.split("\n").map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-2" : ""}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested questions */}
          {messages.length <= 1 && !isLoading && (
            <div className="border-t border-gray-100 bg-white px-5 py-3">
              <p className="mb-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
                Suggested questions
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input area */}
          <div className="border-t border-gray-100 bg-white px-4 py-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  isLoading ? "Waiting for response..." : "Type your message..."
                }
                className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        {/* Connection error indicator */}
        {apiError === "connection_error" && (
          <p className="mt-3 text-center text-xs text-gray-400">
            Having trouble connecting to the AI service. Responses may be delayed.
          </p>
        )}
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-20 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            Want this on your site?
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            We'll build and deploy a custom AI chatbot that qualifies your leads
            24/7. No coding required.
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
