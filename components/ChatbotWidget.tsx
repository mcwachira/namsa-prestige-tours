"use client";

import { useState, useRef, useEffect, useId } from "react";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────────────────

type Role = "bot" | "user";

interface Message {
  id: string;
  role: Role;
  text: string;
}

type Stage =
  | "greeting"
  | "ask_interest"
  | "ask_name"
  | "ask_email"
  | "confirm"
  | "done";

// ── Conversation script ────────────────────────────────────────────────────

const SCRIPTS: Partial<Record<Stage, string>> = {
  greeting:
    "Hello! 👋 I'm Kioni, your Namsa Prestige travel assistant. I'd love to help you plan your perfect African adventure!",
  ask_interest:
    "What kind of experience are you dreaming of? 🌍 (e.g. Safari, Beach, Cultural tour, Adventure…)",
  ask_name: "Wonderful choice! May I have your name so I can personalise your recommendations?",
  ask_email:
    "Great to meet you! What's the best email address to send your tailored itinerary to?",
  confirm:
    "Perfect! I've noted your interest. One of our expert travel consultants will reach out within 24 hours with a custom itinerary just for you. ✨",
  done: "Is there anything else I can help you with? You can also reach us on WhatsApp or via our contact form.",
};

const QUICK_REPLIES: Partial<Record<Stage, string[]>> = {
  ask_interest: ["🦁 Safari", "🏖️ Beach", "🏛️ Cultural", "🧗 Adventure", "✨ Surprise me!"],
};

// ── Component ─────────────────────────────────────────────────────────────

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<Stage>("greeting");
  const [lead, setLead] = useState({ name: "", email: "", interest: "" });
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const widgetId = useId();
  const titleId = `chatbot-title-${widgetId}`;

  // Send initial greeting on first open
  useEffect(() => {
    if (open && messages.length === 0) {
      addBotMessage(SCRIPTS.greeting!, "ask_interest");
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setUnread(0);
    }
  }, [open]);

  function addBotMessage(text: string, nextStage?: Stage) {
    setTyping(true);
    // Simulate typing delay
    setTimeout(
      () => {
        setTyping(false);
        const msg: Message = {
          id: Math.random().toString(36).slice(2),
          role: "bot",
          text,
        };
        setMessages((prev) => [...prev, msg]);
        if (nextStage) setStage(nextStage);
        if (!open) setUnread((n) => n + 1);
      },
      600 + Math.random() * 400
    );
  }

  function addUserMessage(text: string) {
    const msg: Message = {
      id: Math.random().toString(36).slice(2),
      role: "user",
      text,
    };
    setMessages((prev) => [...prev, msg]);
  }

  function handleSend(text?: string) {
    const value = (text ?? input).trim();
    if (!value) return;

    setInput("");
    addUserMessage(value);

    // State machine
    switch (stage) {
      case "ask_interest": {
        setLead((l) => ({ ...l, interest: value }));
        addBotMessage(SCRIPTS.ask_name!, "ask_name");
        break;
      }
      case "ask_name": {
        setLead((l) => ({ ...l, name: value }));
        addBotMessage(
          `Nice to meet you, ${value}! 😊 ${SCRIPTS.ask_email}`,
          "ask_email"
        );
        break;
      }
      case "ask_email": {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!emailValid) {
          addBotMessage("That doesn't look like a valid email. Could you double-check it?");
          return;
        }
        const captured = { ...lead, email: value };
        setLead(captured);
        // Save lead to Supabase
        saveLead(captured).catch(console.error);
        addBotMessage(SCRIPTS.confirm!, "done");
        break;
      }
      case "done": {
        addBotMessage(
          "Feel free to browse our tours at namsaprestige.com/tours or reach out via WhatsApp — we're always happy to chat! 🌟",
          "done"
        );
        break;
      }
    }
  }

  async function saveLead(data: typeof lead) {
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "chatbot" }),
      });
    } catch {
      // Silent fail — don't break the UX
    }
  }

  const quickReplies = QUICK_REPLIES[stage];

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Chat with us – AI travel assistant"}
        aria-expanded={open}
        aria-controls={open ? `chatbot-panel-${widgetId}` : undefined}
        className={cn(
          "fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg",
          "bg-secondary text-secondary-foreground",
          "hover:scale-110 active:scale-95 transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2"
        )}
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        )}
        {!open && unread > 0 && (
          <span
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center"
            aria-label={`${unread} unread message${unread > 1 ? "s" : ""}`}
          >
            {unread}
          </span>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          id={`chatbot-panel-${widgetId}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            "fixed bottom-24 left-6 z-50",
            "w-[calc(100vw-3rem)] max-w-sm",
            "bg-card border border-border rounded-2xl shadow-2xl",
            "flex flex-col overflow-hidden",
            "animate-slide-up"
          )}
          style={{ maxHeight: "min(520px, calc(100vh - 8rem))" }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-secondary text-secondary-foreground shrink-0">
            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <Bot className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 id={titleId} className="font-semibold text-sm leading-none">
                Kioni
              </h2>
              <p className="text-xs text-secondary-foreground/60 mt-0.5">
                AI Travel Assistant · Usually replies instantly
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" title="Online" />
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
            role="log"
            aria-label="Chat messages"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}

            {typing && (
              <div className="flex items-end gap-2" aria-label="Kioni is typing">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                </div>
                <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-2.5">
                  <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" aria-hidden="true" />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          {quickReplies && quickReplies.length > 0 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap" role="group" aria-label="Quick reply options">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleSend(reply)}
                  className="text-xs px-3 py-1.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 px-3 py-3 border-t border-border shrink-0"
            aria-label="Send a message"
          >
            <label htmlFor={`chatbot-input-${widgetId}`} className="sr-only">
              Type your message
            </label>
            <input
              ref={inputRef}
              id={`chatbot-input-${widgetId}`}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                stage === "ask_email"
                  ? "your@email.com"
                  : stage === "ask_name"
                  ? "Your name…"
                  : "Type a message…"
              }
              className="flex-1 px-3 py-2 rounded-xl bg-muted/60 border border-border text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary placeholder:text-muted-foreground"
              autoComplete={stage === "ask_email" ? "email" : stage === "ask_name" ? "name" : "off"}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-yellow-500 transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="text-center text-[10px] text-muted-foreground/50 pb-2">
            Powered by Namsa Prestige AI · Your data is safe
          </p>
        </div>
      )}
    </>
  );
}

function ChatBubble({ message }: { message: Message }) {
  const isBot = message.role === "bot";

  return (
    <div className={cn("flex items-end gap-2", !isBot && "flex-row-reverse")}>
      {isBot ? (
        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <Bot className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        </div>
      ) : (
        <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0">
          <User className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        </div>
      )}
      <div
        className={cn(
          "max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
          isBot
            ? "bg-muted text-foreground rounded-bl-sm"
            : "bg-primary text-primary-foreground rounded-br-sm"
        )}
      >
        {message.text}
      </div>
    </div>
  );
}