import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, User, Loader2, MessageCircle, Phone, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

type Lang = "en" | "am";

const WELCOME: Record<Lang, Message> = {
  en: {
    role: "assistant",
    content:
      "Hello! I'm Doctor, your virtual dental assistant at Hawassa Specialty Dental Clinic. I can answer questions about our services, dental procedures, or help you book an appointment. How can I help you today?",
  },
  am: {
    role: "assistant",
    content:
      "ሰላም! እኔ ዶክተር ነኝ፤ የሃዋሳ ስፔሻሊቲ የጥርስ ክሊኒክ ምናባዊ ረዳትዎ። ስለ አገልግሎቶቻችን፣ ስለ የጥርስ ሕክምና ወይም ቀጠሮ ለመያዝ ጥያቄ ካሉዎት በደስታ ልረዳዎ እፈልጋለሁ። ዛሬ እንዴት ልረዳዎ?",
  },
};

const QUICK: Record<Lang, string[]> = {
  en: [
    "What services do you offer?",
    "How do I book an appointment?",
    "What are your opening hours?",
    "Do you treat children?",
  ],
  am: [
    "ምን አገልግሎቶች ይሰጣሉ?",
    "ቀጠሮ እንዴት ይያዛል?",
    "የሥራ ሰዓቶቻችሁ ምንድን ናቸው?",
    "ህጻናትን ይታከማሉ?",
  ],
};

const ERROR_MSG: Record<Lang, string> = {
  en: "I'm having trouble connecting right now. Please call us directly at 0904959697 and we'll be happy to help.",
  am: "አሁን ለማገናኘት ችግር አጋጥሞኛል። እባክዎ በቀጥታ 0904959697 ይደውሉልን፤ ለማገዝ ዝግጁ ነን።",
};

export default function DoctorChat() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [messages, setMessages] = useState<Message[]>([WELCOME.en]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function switchLang(newLang: Lang) {
    setLang(newLang);
    setMessages([WELCOME[newLang]]);
    setInput("");
  }

  async function sendMessage(content: string) {
    if (!content.trim() || loading) return;

    const userMsg: Message = { role: "user", content: content.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) throw new Error("Network error");

      const data = (await res.json()) as { message: string };
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: ERROR_MSG[lang] },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const placeholder = lang === "en" ? "Ask Doctor anything…" : "ዶክተርን ይጠይቁ…";
  const typingLabel = lang === "en" ? "Doctor is typing…" : "ዶክተር እየጻፈ ነው…";

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary shadow-2xl flex items-center justify-center text-white hover:bg-primary/90 transition-colors group"
            aria-label="Open Doctor chat"
          >
            <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
            {hasUnread && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">1</span>
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] flex flex-col rounded-3xl shadow-2xl overflow-hidden bg-white border border-border/30"
            style={{ height: "min(600px, calc(100vh - 5rem))" }}
          >
            {/* Header */}
            <div className="bg-primary px-5 py-3.5 flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-white leading-tight">Doctor</p>
                <p className="text-xs text-white/70 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {lang === "en" ? "Virtual Dental Assistant · Online" : "ምናባዊ የጥርስ ረዳት · ተገናኝቷል"}
                </p>
              </div>

              {/* Language Toggle */}
              <div className="flex items-center bg-white/15 rounded-full p-0.5 gap-0.5">
                <button
                  onClick={() => switchLang("en")}
                  title="Switch to English"
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full transition-all ${
                    lang === "en" ? "bg-white text-primary" : "text-white/70 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => switchLang("am")}
                  title="ወደ አማርኛ ቀይር"
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full transition-all ${
                    lang === "am" ? "bg-white text-primary" : "text-white/70 hover:text-white"
                  }`}
                >
                  አማ
                </button>
              </div>

              {/* Call */}
              <a
                href="tel:0904959697"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                title="Call the clinic"
              >
                <Phone className="w-4 h-4 text-white" />
              </a>

              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Language tip banner */}
            <div className="bg-accent/10 border-b border-accent/20 px-4 py-1.5 flex items-center gap-2 shrink-0">
              <Languages className="w-3.5 h-3.5 text-accent shrink-0" />
              <p className="text-[11px] text-primary/70 font-medium">
                {lang === "en"
                  ? "Responds in English & Amharic · Use the EN / አማ toggle above"
                  : "በእንግሊዝኛ እና አማርኛ ይመልሳል · ከላይ EN / አማ ይጠቀሙ"}
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-primary/3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "assistant"
                        ? "bg-white text-foreground shadow-sm rounded-tl-sm border border-border/30"
                        : "bg-primary text-white rounded-tr-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="bg-white border border-border/30 shadow-sm px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-primary animate-spin" />
                    <span className="text-sm text-muted-foreground">{typingLabel}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && !loading && (
              <div className="px-4 pb-2 flex flex-wrap gap-2 shrink-0 bg-white border-t border-border/20 pt-3">
                {QUICK[lang].map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-primary/8 text-primary border border-primary/20 rounded-full px-3 py-1.5 hover:bg-primary hover:text-white transition-colors font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 border-t border-border/20 bg-white flex gap-2 items-center shrink-0">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={loading}
                className="flex-1 text-sm bg-primary/5 rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/30 border border-border/30 placeholder:text-muted-foreground disabled:opacity-50 transition-all"
              />
              <Button
                size="icon"
                disabled={!input.trim() || loading}
                onClick={() => sendMessage(input)}
                className="rounded-full w-10 h-10 bg-primary hover:bg-primary/90 shrink-0 transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-white text-center border-t border-border/10">
              <p className="text-[10px] text-muted-foreground">
                {lang === "en"
                  ? <>Hawassa Specialty Dental Clinic · Emergencies: <a href="tel:0904959697" className="text-primary font-medium">0904959697</a></>
                  : <>የሃዋሳ ስፔሻሊቲ የጥርስ ክሊኒክ · አደጋ: <a href="tel:0904959697" className="text-primary font-medium">0904959697</a></>
                }
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
