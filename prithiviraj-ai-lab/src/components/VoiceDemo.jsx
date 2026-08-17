import { useState, useRef } from "react";
import { Mic, MicOff, Info } from "lucide-react";
import SectionHeading from "./SectionHeading";
import PanelFrame from "./PanelFrame";

export default function VoiceDemo() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported] = useState(
    () => typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
  );
  const recognitionRef = useRef(null);

  const toggleListening = () => {
    if (!supported) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (e) => setTranscript(e.results[0][0].transcript);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Voice AI Demo"
          title="Speak to the lab — browser speech recognition only."
          description="This uses your browser's built-in speech recognition to transcribe speech to text. A production voice agent would connect a provider like ElevenLabs for natural speech synthesis — that integration isn't wired up here."
        />

        <PanelFrame label="voice-demo — browser-speech-api">
          <div className="flex flex-col items-center gap-6 py-4 text-center">
            <button
              onClick={toggleListening}
              disabled={!supported}
              aria-pressed={listening}
              className={`focus-ring flex h-20 w-20 items-center justify-center rounded-full border-2 transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                listening ? "border-rose bg-rose/10 text-rose" : "border-violet bg-violet/10 text-violet hover:bg-violet/20"
              }`}
            >
              {listening ? <MicOff className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
            </button>

            <p className="mono-label text-[11px] text-ink-faint">
              {!supported ? "Speech recognition not supported in this browser" : listening ? "Listening..." : "Tap to speak"}
            </p>

            {transcript && (
              <p className="max-w-md rounded-lg border border-hairline bg-panel-raised px-4 py-3 text-sm text-ink-dim">
                “{transcript}”
              </p>
            )}

            <div className="flex max-w-md items-start gap-2 rounded-lg border border-hairline bg-panel-raised px-4 py-3 text-left">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
              <p className="text-[13px] leading-relaxed text-ink-dim">
                Voice output (text-to-speech) can be added later via ElevenLabs or another voice
                provider. This demo only covers speech-to-text in the browser.
              </p>
            </div>
          </div>
        </PanelFrame>
      </div>
    </section>
  );
}
