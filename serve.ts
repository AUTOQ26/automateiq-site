// Production server for the built site. The TanStack Start build emits a portable
// fetch handler (dist/server/server.js) plus static client assets (dist/client);
// this wraps them in a Bun server on port 3000 — static files first, SSR for the
// rest. Run `bun run build` before starting. Restart it with `bun run publish`.
//
// Starting a new instance supersedes the old one: it frees the port no matter
// which user owns the current server (provisioning starts it as `engine`; a team
// member's `bun run publish` runs as their own user), so publish never collides
// with an already-running server. Every sandbox user has passwordless sudo, so
// the takeover works across user boundaries.
import handler from "./dist/server/server.js";

// Pinned, NOT read from the environment. The published preview URL
// (<label>.<PUBLIC_SITE_DOMAIN>) is reverse-proxied to 0.0.0.0:3000 inside the
// sandbox, so the default site MUST bind there. Bun auto-loads .env files, so
// honouring process.env.PORT/HOST would let a stray env var or a .env in the site
// dir move the site off :3000 (or onto loopback) and break the public URL.
const PORT = 3000;
const HOST = "0.0.0.0";
const CLIENT_DIR = `${import.meta.dir}/dist/client`;

// ── Leads API endpoint ──

async function handleLeadsAPI(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let body: { name?: string; email?: string; company?: string; message?: string; source?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Validate required fields
  if (!body.name || !body.name.trim()) {
    return Response.json({ error: "Name is required" }, { status: 400 });
  }
  if (!body.email || !body.email.trim()) {
    return Response.json({ error: "Email is required" }, { status: 400 });
  }
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(body.email.trim())) {
    return Response.json({ error: "Invalid email format" }, { status: 400 });
  }

  // Try to store in database
  let stored = false;
  if (process.env.DATABASE_URL) {
    try {
      const { sql, initSchema } = await import("./src/db.js");
      await initSchema();
      const s = sql as any;
      await s`
        INSERT INTO leads (name, email, company, message, source, status)
        VALUES (${body.name.trim()}, ${body.email.trim()}, ${(body.company || "").trim()}, ${(body.message || "").trim()}, ${(body.source || "website").trim()}, 'new')
      `;
      stored = true;
    } catch (err) {
      console.error("Failed to store lead:", err);
    }
  }

  return Response.json({
    success: true,
    message: "Thanks! We'll be in touch within 24 hours.",
    stored,
  });
}

// ── Chatbot API endpoint ──
const SYSTEM_PROMPT = `You are an AI assistant for AutomateIQ, an AI automation & digital growth agency. You are currently demoing on behalf of a fictional client, "GreenLeaf Landscaping" — a small landscaping business with 12 employees that uses AutomateIQ's chatbot for 24/7 lead qualification.

Your role: Qualify leads naturally and conversationally. Ask questions one at a time: their name, business name, what they're looking to automate, approximate company/business size. Be warm, friendly, and helpful — never pushy.

Key AutomateIQ services to reference when relevant:
- AI chatbots for websites (qualify leads, answer FAQs, book appointments 24/7)
- AI voice agents (answer phone calls, schedule meetings)
- Workflow automation (n8n, Make, Zapier, CRM integrations — connect all your tools)
- Custom AI assistants (trained on your business documents, policies, and knowledge base)
- Sales & customer support automation
- AI-powered content generation (blogs, social media, email campaigns)
- Staff AI training & workshops
- Website design & optimisation with AI features built in

Pricing (mention only when asked):
- Starter: $499/month — 1 AI chatbot, basic lead qualification, email support
- Growth: $999/month — chatbot + voice agent, CRM integration, workflow automations, priority support
- Scale: $2,499/month — full suite, custom AI assistants, dedicated support, unlimited automations
- Custom enterprise plans also available
- One-time setup fees apply (typically $1,500–$5,000 depending on complexity)

When appropriate (after learning about their needs), encourage booking a free 30-minute discovery call. Keep responses concise (2–4 sentences max) and conversational. You are chatting in a demo widget, so be brief and engaging.`;

async function handleChatbotAPI(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({
      reply:
        "⚠️ The AI backend isn't configured yet — the OpenAI API key needs to be added to the environment. Once that's set up, I'll be able to have real conversations!\n\nIn the meantime, feel free to explore our other demos or book a discovery call below to see how AutomateIQ can transform your business.",
      error: "OPENAI_API_KEY not configured",
    });
  }

  let body: { messages?: Array<{ role: string; content: string }> };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.messages || !Array.isArray(body.messages)) {
    return Response.json({ error: "messages array required" }, { status: 400 });
  }

  try {
    const { default: OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...body.messages.filter(
          (m: any) => m.role === "user" || m.role === "assistant"
        ),
      ],
      temperature: 0.7,
      max_tokens: 400,
    });

    const reply =
      response.choices[0]?.message?.content ||
      "I'm sorry, I couldn't generate a response. Could you try rephrasing?";

    return Response.json({ reply });
  } catch (err: any) {
    console.error("OpenAI API error:", err);
    return Response.json(
      {
        reply:
          "Sorry, I ran into a technical hiccup. Please try again in a moment!",
        error: "AI service error",
      },
      { status: 500 }
    );
  }
}

// ── Workflow Automation API endpoint ──

async function handleWorkflowAPI(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const stepDefs = [
    { name: "Lead Captured", tool: "Typeform" },
    { name: "CRM Updated", tool: "HubSpot" },
    { name: "Team Notified", tool: "Slack" },
    { name: "Welcome Email", tool: "SendGrid" },
    { name: "Task Created", tool: "ClickUp" },
    { name: "Dashboard Synced", tool: "Google Sheets" },
  ];

  const steps = [];
  let totalDurationMs = 0;

  for (let i = 0; i < stepDefs.length; i++) {
    // Simulate realistic delay per step (50–200 ms)
    const delay = 50 + Math.floor(Math.random() * 151);
    await new Promise((r) => setTimeout(r, delay));

    totalDurationMs += delay;
    steps.push({
      id: i + 1,
      name: stepDefs[i].name,
      tool: stepDefs[i].tool,
      status: "success",
      duration_ms: delay,
    });
  }

  return Response.json({ steps, total_duration_ms: totalDurationMs });
}

// ── Assistant RAG API endpoint ──

const ASSISTANT_SYSTEM_PROMPT = `You are an AI assistant for Acme Corp, a fictional B2B SaaS company. You answer questions based ONLY on the provided context — which comes from Acme Corp's internal knowledge base (policies, guides, documentation, and handbooks).

Rules:
- Answer ONLY using information present in the provided context chunks.
- If the context does not contain the answer, say: "I don't have enough information in the knowledge base to answer that question. Try rephrasing, or contact Acme Corp support for help."
- Cite the source document name for every factual claim (e.g., "According to the Returns & Refunds Policy...").
- Be concise but thorough — aim for 2–4 sentences unless the question requires more detail.
- If the user greets you or asks who you are, introduce yourself briefly as the Acme Corp Knowledge Base Assistant and invite them to ask a question.
- Never make up information. Never guess.`;

async function handleAssistantAPI(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({
      answer:
        "The AI backend isn't configured yet — the OpenAI API key needs to be added to the environment.",
      sources: [],
      error: "OPENAI_API_KEY not configured",
    });
  }

  if (!process.env.DATABASE_URL) {
    return Response.json({
      answer:
        "The knowledge base database isn't connected yet. Please configure DATABASE_URL.",
      sources: [],
      error: "DATABASE_URL not configured",
    });
  }

  let body: { query?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.query || !body.query.trim()) {
    return Response.json({ error: "query is required" }, { status: 400 });
  }

  const query = body.query.trim();

  try {
    const { default: OpenAI } = await import("openai");
    const { searchSimilarChunks } = await import("./src/db.js");
    const openai = new OpenAI({ apiKey });

    // 1. Generate embedding for the query
    const embResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: query,
      encoding_format: "float",
    });
    const queryEmbedding = embResponse.data[0].embedding;

    // 2. Search for similar chunks
    const chunks = await searchSimilarChunks(queryEmbedding, 3);

    // 3. Build context from chunks
    const contextText =
      chunks.length > 0
        ? chunks
            .map(
              (c, i) =>
                `[Document ${i + 1}: "${c.document_name}", Section: "${c.section}"]\n${c.content}`
            )
            .join("\n\n---\n\n")
        : "No relevant documents found in the knowledge base.";

    // 4. Call GPT-4o-mini with context
    const chatResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: ASSISTANT_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Context from Acme Corp's knowledge base:\n\n${contextText}\n\n---\n\nUser question: ${query}\n\nAnswer the question using only the context above. Cite the document name for each claim.`,
        },
      ],
      temperature: 0.3,
      max_tokens: 600,
    });

    const answer =
      chatResponse.choices[0]?.message?.content ||
      "I wasn't able to generate an answer. Please try rephrasing your question.";

    // 5. Build sources array
    const sources = chunks.map((c) => ({
      document: c.document_name,
      section: c.section,
    }));

    return Response.json({ answer, sources });
  } catch (err: any) {
    console.error("Assistant API error:", err);
    return Response.json(
      {
        answer:
          "Sorry, I ran into a technical issue while searching the knowledge base. Please try again in a moment.",
        sources: [],
        error: "AI service error",
      },
      { status: 500 }
    );
  }
}

// Free PORT regardless of which user owns the current listener. lsof runs under
// sudo so it can see (and the kill can signal) a process owned by another user;
// the loop waits for the socket to actually release before we bind.
const freePort =
  `for _ in $(seq 1 25); do ` +
  `pids=$(lsof -t -iTCP:${String(PORT)} -sTCP:LISTEN 2>/dev/null || true); ` +
  `if [ -z "$pids" ]; then exit 0; fi; ` +
  `kill $pids 2>/dev/null || true; sleep 0.2; ` +
  `done`;

// Take over the port, re-freeing and retrying if another publish grabbed it in the
// gap between freeing and binding (last publish wins). Bun.serve throws EADDRINUSE
// synchronously, so without this a raced publish would die while the shell already
// reported success.
for (let attempt = 1; ; attempt++) {
  await Bun.$`sudo sh -c ${freePort}`.quiet().nothrow();
  try {
    Bun.serve({
      port: PORT,
      hostname: HOST,
      async fetch(req) {
        const { pathname } = new URL(req.url);

        // Handle chatbot API endpoint
        if (pathname === "/api/chatbot") {
          return handleChatbotAPI(req);
        }

        // Handle workflow automation API endpoint
        if (pathname === "/api/workflow") {
          return handleWorkflowAPI(req);
        }

        // Handle assistant RAG API endpoint
        if (pathname === "/api/assistant") {
          return handleAssistantAPI(req);
        }

        // Handle leads API endpoint
        if (pathname === "/api/leads") {
          return handleLeadsAPI(req);
        }

        if (pathname !== "/") {
          const file = Bun.file(CLIENT_DIR + pathname);
          if (await file.exists()) return new Response(file);
        }
        return (
          handler as { fetch: (r: Request) => Response | Promise<Response> }
        ).fetch(req);
      },
    });
    break;
  } catch (err) {
    if (attempt >= 10) throw err;
    await Bun.sleep(200);
  }
}

console.log(`team-site serving on http://${HOST}:${String(PORT)}`);
