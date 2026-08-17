import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import SectionHeading from "./SectionHeading";
import PanelFrame from "./PanelFrame";
import { SAMPLE_QUESTIONS, getLocalAnswer } from "../data/knowledgeBase";

const WELCOME = {
  role: "agent",
  text: "Hi, I'm the local demo agent for this lab. Try one of the sample questions below, or type your own.",
};

export default function AskAILab() {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const ask = (question) => {
    const q = question.trim();
    if (!q) return;
    const answer = getLocalAnswer(q);
    setMessages((m) => [...m, { role: "user", text: q }, { role: "agent", text: answer }]);
    setInput("");
  };

  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Ask My AI Lab"
          title="Demo Agent — Local Knowledge Mode"
          description="This chat runs entirely on a local JavaScript knowledge base in your browser. No LLM API is connected — it's a scripted demo of how a Q&A agent responds."
        />

        <PanelFrame label="demo-agent — local-knowledge-mode">
          <div ref={scrollRef} className="flex max-h-80 flex-col gap-4 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse text-right" : ""}`}>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                    m.role === "agent" ? "border-violet/50 bg-violet/10 text-violet" : "border-cyan/50 bg-cyan/10 text-cyan"
                  }`}
                >
                  {m.role === "agent" ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                </span>
                <p
                  className={`max-w-[80%] rounded-xl border border-hairline px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "agent" ? "bg-panel-raised text-ink-dim" : "bg-cyan/10 text-ink"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="focus-ring mono-label rounded-full border border-hairline bg-panel-raised px-3 py-1.5 text-[10.5px] text-ink-dim transition-colors hover:border-cyan/50 hover:text-ink"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="mt-5 flex items-center gap-2 border-t border-hairline pt-5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the demo agent something..."
              className="focus-ring w-full rounded-lg border border-hairline bg-void px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint"
            />
            <button
              type="submit"
              aria-label="Send"
              className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet text-void transition-transform hover:-translate-y-0.5"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </PanelFrame>
      </div>
    </section>
  );
}
