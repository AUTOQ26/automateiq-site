import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";

export const Route = createFileRoute("/demos/voice-agent")({
  component: VoiceAgentDemo,
});

interface TranscriptLine {
  speaker: "agent" | "customer";
  text: string;
  /** Start time as a fraction of total audio duration (0–1) */
  fractionStart: number;
}

const transcript: TranscriptLine[] = [
  {
    speaker: "agent",
    text: "Thank you for calling GreenLeaf Landscaping. This is Ava, how can I help you today?",
    fractionStart: 0.0,
  },
  {
    speaker: "customer",
    text: "Hi, I'd like to get a quote for a complete garden redesign. My backyard is about 200 square metres.",
    fractionStart: 0.1,
  },
  {
    speaker: "agent",
    text: "That sounds like a wonderful project. I can definitely help with that. Do you have a particular style or budget in mind?",
    fractionStart: 0.23,
  },
  {
    speaker: "customer",
    text: "Something low-maintenance with native plants. My budget is around five to eight thousand dollars.",
    fractionStart: 0.36,
  },
  {
    speaker: "agent",
    text: "Great choice — native gardens are beautiful and water-efficient. We have a specialist who handles projects in that range. Would you like me to schedule a free on-site consultation for this Thursday or Friday?",
    fractionStart: 0.47,
  },
  {
    speaker: "customer",
    text: "Friday works. Anytime after 1pm.",
    fractionStart: 0.69,
  },
  {
    speaker: "agent",
    text: "Perfect. I've booked you in for Friday at 2pm with our senior landscape designer, Mark. You'll receive a confirmation email shortly. Is there anything else I can help with?",
    fractionStart: 0.73,
  },
  {
    speaker: "customer",
    text: "No, that's everything. Thanks Ava!",
    fractionStart: 0.91,
  },
  {
    speaker: "agent",
    text: "You're welcome! We'll see you Friday. Have a great day!",
    fractionStart: 0.95,
  },
];

const BAR_COUNT = 40;
// Waveform bar heights matched to a pseudo audio pattern
const BAR_HEIGHTS = [
  8, 16, 28, 36, 40, 32, 20, 12, 18, 28, 36, 48, 44, 32, 24, 20, 28, 40, 48, 44,
  36, 28, 20, 16, 24, 36, 44, 48, 40, 32, 24, 16, 12, 18, 28, 38, 44, 36, 24, 12,
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function VoiceAgentDemo() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);
  const [duration, setDuration] = useState(55); // Estimated, updated when metadata loads
  const [currentTime, setCurrentTime] = useState(0);
  const [audioReady, setAudioReady] = useState(false);

  // Derive actual line start times from fractions and duration
  const lineTimestamps = transcript.map((l) => l.fractionStart * duration);

  const updateCurrentLine = useCallback(
    (time: number) => {
      let active = -1;
      for (let i = transcript.length - 1; i >= 0; i--) {
        if (time >= lineTimestamps[i]) {
          active = i;
          break;
        }
      }
      setCurrentLine(active);
    },
    [duration]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setAudioReady(true);
    };

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      updateCurrentLine(audio.currentTime);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentLine(-1);
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [updateCurrentLine]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      // Reset if at end
      if (audio.ended) {
        audio.currentTime = 0;
        setCurrentLine(-1);
      }
      audio.play().catch(() => {
        // Autoplay may be blocked; handle gracefully
      });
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
          AI Voice Agent Sample
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Listen to how our AI voice agent handles a real inbound sales call — qualifying, scheduling, and delighting customers.
        </p>
      </section>

      {/* Audio visualizer + transcript */}
      <section className="mx-auto -mt-10 max-w-3xl px-6 pb-20">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Audio player */}
          <div className="bg-slate-900 px-6 py-8">
            <div className="mx-auto max-w-md text-center">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Sample Call Recording
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                GreenLeaf Landscaping — Inbound Lead Call
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Duration: {formatTime(duration)}
              </p>

              {/* Waveform visualizer */}
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: BAR_COUNT }).map((_, i) => {
                  const baseHeight = BAR_HEIGHTS[i] || 20;
                  const progressFraction = duration > 0 ? currentTime / duration : 0;
                  const barPosition = i / BAR_COUNT;
                  const isActive = isPlaying && barPosition <= progressFraction;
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
                disabled={!audioReady}
                className={`mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all ${
                  audioReady
                    ? "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30"
                    : "cursor-not-allowed bg-gray-600 opacity-60"
                }`}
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
                    {audioReady ? "Play Sample Call" : "Loading audio…"}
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
                const ts = lineTimestamps[i];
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
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {line.speaker === "agent" ? "AI" : "C"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-900">
                          {line.speaker === "agent" ? "Ava (AI Agent)" : "Customer"}
                        </span>
                        <span className="text-xs text-gray-400">{formatTime(ts)}</span>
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

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src="/voice-demo-call.mp3"
        preload="auto"
      />
    </main>
  );
}
