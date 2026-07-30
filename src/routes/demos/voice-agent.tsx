import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/demos/voice-agent")({
  component: VoiceAgentDemo,
});

interface TranscriptLine {
  speaker: "agent" | "customer";
  text: string;
  time: string;
}

const transcript: TranscriptLine[] = [
  {
    speaker: "agent",
    text: "Thank you for calling GreenLeaf Landscaping. This is Ava, their AI assistant. How can I help you today?",
    time: "0:00",
  },
  {
    speaker: "customer",
    text: "Hi, I'm looking to get a quote for a backyard redesign. We've got about half an acre and we want new pavers, some planting, and maybe a water feature.",
    time: "0:04",
  },
  {
    speaker: "agent",
    text: "That sounds like a wonderful project! I'd love to get you on the schedule for a consultation. I have a few quick questions to make sure we match you with the right designer. Sound good?",
    time: "0:09",
  },
  {
    speaker: "customer",
    text: "Sure, go ahead.",
    time: "0:14",
  },
  {
    speaker: "agent",
    text: "Great! First — what's your approximate budget range for this project? We typically work with projects starting around $15,000 for half-acre designs.",
    time: "0:15",
  },
  {
    speaker: "customer",
    text: "We're thinking somewhere in the $20,000 to $30,000 range.",
    time: "0:21",
  },
  {
    speaker: "agent",
    text: "Perfect, that fits right within our typical scope. And what's your ideal timeline? Are you hoping to have this done by a specific date?",
    time: "0:24",
  },
  {
    speaker: "customer",
    text: "We'd love to have it ready by early summer — so maybe start in the next month or two?",
    time: "0:29",
  },
  {
    speaker: "agent",
    text: "Early summer is definitely achievable. I can see that our senior designer, Mark, has availability starting the second week of next month. Would you like me to book you in for a free on-site consultation with Mark? He'll walk the property with you, take measurements, and sketch out some initial ideas — no obligation.",
    time: "0:32",
  },
  {
    speaker: "customer",
    text: "That would be great. What times does he have?",
    time: "0:40",
  },
  {
    speaker: "agent",
    text: "Mark has Tuesday the 18th at 10am or Thursday the 20th at 2pm. Which works better for you?",
    time: "0:42",
  },
  {
    speaker: "customer",
    text: "Tuesday at 10 works perfectly.",
    time: "0:46",
  },
  {
    speaker: "agent",
    text: "You're all set! I've booked Mark for Tuesday the 18th at 10am at your property. You'll receive a confirmation email and a text reminder the day before. Is there anything else I can help with?",
    time: "0:48",
  },
  {
    speaker: "customer",
    text: "No, that's everything. Thank you so much!",
    time: "0:54",
  },
  {
    speaker: "agent",
    text: "You're very welcome! Thanks for calling GreenLeaf Landscaping. Have a great day!",
    time: "0:56",
  },
];

function VoiceAgentDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);

  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    setCurrentLine(-1);

    let i = 0;
    const interval = setInterval(() => {
      if (i >= transcript.length) {
        clearInterval(interval);
        setIsPlaying(false);
        return;
      }
      setCurrentLine(i);
      i++;
    }, 2000);

    // Store interval for cleanup
    (window as unknown as Record<string, unknown>).__voiceInterval = interval;
  };

  return (
    <main className="flex-1 bg-gray-50">
      {/* Page header */}
      <section className="bg-slate-950 px-6 pb-16 pt-28 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Interactive Demo
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          AI Voice Agent Sample
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Listen to how our AI voice agent handles a real inbound sales call — qualifying, scheduling, and delighting customers.
        </p>
      </section>

      {/* Audio visualizer + transcript */}
      <section className="mx-auto -mt-10 max-w-3xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Mock audio player */}
          <div className="bg-slate-900 px-6 py-8">
            <div className="mx-auto max-w-md text-center">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Sample Call Recording
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                GreenLeaf Landscaping — Inbound Lead Call
              </p>
              <p className="mt-1 text-sm text-gray-400">Duration: 0:58</p>

              {/* Waveform visualizer */}
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: 40 }).map((_, i) => {
                  const heights = [8, 16, 24, 32, 28, 20, 12, 18, 28, 36, 40, 48, 44, 32, 24, 20, 28, 40, 48, 44, 36, 28, 20, 16, 24, 36, 44, 48, 40, 32, 24, 16, 12, 18, 28, 38, 44, 36, 24, 12];
                  const baseHeight = heights[i] || 20;
                  const isActive = isPlaying && i <= Math.floor((currentLine / transcript.length) * 40);
                  return (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${
                        isActive ? "bg-indigo-400" : "bg-gray-600"
                      } ${isPlaying ? "animate-pulse" : ""}`}
                      style={{
                        height: `${baseHeight * 0.7}px`,
                        animationDelay: `${i * 30}ms`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Play button */}
              <button
                onClick={togglePlayback}
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30"
              >
                {isPlaying ? (
                  <>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                    Pause Playback
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                    Play Sample Call
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Transcript */}
          <div className="max-h-[500px] overflow-y-auto bg-white p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
              Call Transcript
            </h3>
            <div className="space-y-3">
              {transcript.map((line, i) => {
                const highlight = isPlaying && i === currentLine;
                return (
                  <div
                    key={i}
                    className={`flex gap-3 rounded-xl p-3 transition-all duration-300 ${
                      highlight
                        ? "bg-indigo-50 border border-indigo-200 shadow-sm scale-[1.02]"
                        : "border border-transparent"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        line.speaker === "agent"
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {line.speaker === "agent" ? "AI" : "C"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-900">
                          {line.speaker === "agent" ? "AI Assistant" : "Customer"}
                        </span>
                        <span className="text-xs text-gray-400">{line.time}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{line.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-20 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            Never miss another call
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Our AI voice agents answer every call, qualify leads, and book appointments — just like having a 24/7 receptionist.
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
