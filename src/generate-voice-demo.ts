/**
 * generate-voice-demo.ts
 *
 * Generates the voice agent demo audio file using OpenAI TTS.
 * All lines are spoken by the "alloy" voice and saved as a single MP3.
 *
 * Usage: bun run src/generate-voice-demo.ts
 * Output: public/voice-demo-call.mp3
 */
import OpenAI from "openai";
import { writeFileSync } from "fs";

const SCRIPT: string[] = [
  // Ava
  "Thank you for calling GreenLeaf Landscaping. This is Ava, how can I help you today?",
  // Customer
  "Hi, I'd like to get a quote for a complete garden redesign. My backyard is about 200 square metres.",
  // Ava
  "That sounds like a wonderful project. I can definitely help with that. Do you have a particular style or budget in mind?",
  // Customer
  "Something low-maintenance with native plants. My budget is around five to eight thousand dollars.",
  // Ava
  "Great choice — native gardens are beautiful and water-efficient. We have a specialist who handles projects in that range. Would you like me to schedule a free on-site consultation for this Thursday or Friday?",
  // Customer
  "Friday works. Anytime after 1pm.",
  // Ava
  "Perfect. I've booked you in for Friday at 2pm with our senior landscape designer, Mark. You'll receive a confirmation email shortly. Is there anything else I can help with?",
  // Customer
  "No, that's everything. Thanks Ava!",
  // Ava
  "You're welcome! We'll see you Friday. Have a great day!",
];

const OUTPUT_PATH = "public/voice-demo-call.mp3";

async function main() {
  const openai = new OpenAI();

  const buffers: Buffer[] = [];

  for (let i = 0; i < SCRIPT.length; i++) {
    const line = SCRIPT[i];
    console.log(`Generating line ${i + 1}/${SCRIPT.length}: "${line.slice(0, 60)}..."`);

    const response = await openai.audio.speech.create({
      model: "tts-1",
      voice: "alloy",
      input: line,
      response_format: "mp3",
    });

    // In OpenAI v7, the response is a Response-like object with arrayBuffer()
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    buffers.push(buffer);
  }

  // Concatenate all MP3 buffers
  const combined = Buffer.concat(buffers);
  writeFileSync(OUTPUT_PATH, combined);

  const totalSizeKB = (combined.length / 1024).toFixed(1);
  console.log(`\n✅ Saved ${OUTPUT_PATH} (${totalSizeKB} KB, ${SCRIPT.length} lines)`);
}

main().catch((err) => {
  console.error("Failed to generate voice demo:", err);
  process.exit(1);
});
