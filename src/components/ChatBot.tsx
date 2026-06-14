"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Phone,
  MessageSquare,
  ChevronLeft,
} from "lucide-react";
import { site } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };
type Step =
  | "menu"
  | "emergency"
  | "services"
  | "estimate"
  | "areas"
  | "lead-name"
  | "lead-phone"
  | "lead-issue"
  | "done";

const QUICK = [
  { key: "emergency", label: "🚨 I have an emergency" },
  { key: "estimate", label: "📝 Free estimate" },
  { key: "services", label: "🔧 What you fix" },
  { key: "areas", label: "📍 Areas you cover" },
  { key: "human", label: "📞 Talk to a human" },
];

const smsHref = "sms:+13252687568";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("menu");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "👋 Howdy! Welcome to Storey Plumbing — Abilene's trusted plumber. How can we help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ name: "", phone: "", issue: "" });
  const [unread, setUnread] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [msgs, step]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);
  const botSay = (text: string) => setMsgs((p) => [...p, { from: "bot", text }]);

  function openChat() {
    setOpen(true);
    setUnread(false);
  }

  function handleQuick(key: string, label: string) {
    push({ from: "user", text: label });
    switch (key) {
      case "emergency":
        setStep("emergency");
        botSay(
          "We offer 24/7 emergency plumbing repair across the Abilene area. The fastest help is a phone call — tap below to call us right now, or leave your details and we'll reach out."
        );
        break;
      case "estimate":
        setStep("estimate");
        botSay(
          "Happy to give you a free, no-obligation estimate! Leave your details and we'll get right back to you with an honest price."
        );
        break;
      case "services":
        setStep("services");
        botSay(
          "We do water heaters, sewer line replacement, sewer cleaning, water line replacement, repairs & maintenance — for homes and businesses. Want us to take a look at your issue?"
        );
        break;
      case "areas":
        setStep("areas");
        botSay(
          "We serve the greater Abilene, TX area and surrounding Taylor County — Wylie, Buffalo Gap, Tye, Tuscola, Merkel, Clyde and more. Are you nearby?"
        );
        break;
      case "human":
        setStep("menu");
        botSay(
          "You bet — the fastest way to reach us is by phone. Tap below, or leave your details and we'll call you back."
        );
        break;
    }
  }

  function startLead() {
    setStep("lead-name");
    botSay("Great — what's your name?");
  }

  function handleSend() {
    const val = input.trim();
    if (!val) return;
    push({ from: "user", text: val });
    setInput("");

    if (step === "lead-name") {
      setLead((l) => ({ ...l, name: val }));
      setStep("lead-phone");
      botSay(`Thanks, ${val}! What's the best number to reach you?`);
    } else if (step === "lead-phone") {
      setLead((l) => ({ ...l, phone: val }));
      setStep("lead-issue");
      botSay("Got it. Briefly, what's the plumbing issue?");
    } else if (step === "lead-issue") {
      setLead((l) => ({ ...l, issue: val }));
      setStep("done");
      botSay(
        "Perfect — thank you, neighbor! Your request is in and we'll reach out shortly. For an emergency, call or text us right now with the buttons below."
      );
    } else {
      botSay(
        "Thanks! For the quickest help, tap an option above or call us directly below."
      );
    }
  }

  const showInput = step.startsWith("lead-");
  const inLeadFlow = step.startsWith("lead-") || step === "done";

  return (
    <>
      <button
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label="Open chat"
        className="fixed bottom-5 left-5 z-50 grid place-items-center h-14 w-14 rounded-full bg-grad text-white shadow-[0_12px_30px_-8px_rgba(35,72,214,0.9)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {unread && !open && (
          <span className="absolute -top-1 -right-1 grid place-items-center h-5 w-5 rounded-full bg-amber-400 text-[11px] font-bold text-ink ring-2 ring-white">
            1
          </span>
        )}
      </button>

      <div
        className={`fixed bottom-24 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-[380px] origin-bottom-left transition-all duration-300 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-ink/10 h-[560px] max-h-[75vh]">
          <div className="bg-grad-deep p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-white/10">
                <MessageCircle className="h-5 w-5 text-amber-400" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg">Storey Plumbing</div>
                <div className="flex items-center gap-1.5 text-xs text-amber-400">
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulsedot" />
                  Online now · 24/7 emergency
                </div>
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-sand-50">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "user"
                      ? "bg-grad text-white rounded-br-sm"
                      : "bg-white text-ink shadow-sm rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {step === "menu" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q.key}
                    onClick={() => handleQuick(q.key, q.label)}
                    className="rounded-full border border-cobalt-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-cobalt-700 transition-colors hover:bg-cobalt-50"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            {(step === "emergency" ||
              step === "estimate" ||
              step === "services" ||
              step === "areas") && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={startLead}
                  className="rounded-full bg-grad px-4 py-2 text-[13px] font-semibold text-white"
                >
                  ✅ Yes, contact me
                </button>
                <a
                  href={site.phoneHref}
                  className="rounded-full border border-cobalt-200 bg-white px-4 py-2 text-[13px] font-semibold text-cobalt-700"
                >
                  📞 Call now
                </a>
                <button
                  onClick={() => {
                    setStep("menu");
                    botSay("Sure thing — anything else I can help with?");
                  }}
                  className="rounded-full border border-cobalt-200 bg-white px-4 py-2 text-[13px] font-semibold text-cobalt-700"
                >
                  ← Menu
                </button>
              </div>
            )}

            {step === "done" && (
              <div className="grid grid-cols-1 gap-2 pt-1">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl bg-grad px-4 py-3 text-sm font-bold text-white"
                >
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </a>
                <a
                  href={smsHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-cobalt-200 bg-white px-4 py-3 text-sm font-bold text-cobalt-700"
                >
                  <MessageSquare className="h-4 w-4" /> Text us
                </a>
              </div>
            )}
          </div>

          <div className="border-t border-sand-200 bg-white px-3 py-2 flex items-center gap-2">
            {inLeadFlow && (
              <button
                onClick={() => {
                  setStep("menu");
                  botSay("Back to the menu — what can I help with?");
                }}
                aria-label="Back to menu"
                className="grid place-items-center h-10 w-10 shrink-0 rounded-full text-cobalt-600 hover:bg-cobalt-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {showInput ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex-1 flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoFocus
                  placeholder={
                    step === "lead-name"
                      ? "Type your name…"
                      : step === "lead-phone"
                      ? "Type your phone…"
                      : "Describe the issue…"
                  }
                  className="flex-1 rounded-full border border-sand-200 bg-sand-50 px-4 py-2.5 text-sm text-ink outline-none focus:border-cobalt-400 focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid place-items-center h-10 w-10 shrink-0 rounded-full bg-grad text-white"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <a
                href={site.phoneHref}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-grad px-4 py-2.5 text-sm font-bold tracking-wide text-white"
              >
                <Phone className="h-4 w-4" /> Call {site.phone}
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
