import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { X, Send } from "lucide-react";
import { askFaceAssistant } from "@/lib/assistant-client";
import { visitorQuestions } from "@/lib/assistant-input";
import faceLogo from "@/assets/runink-face-logo.png.asset.json";

type Turn = { role: "user" | "assistant"; content: string };

export function FaceChatbot({ onDismiss }: { onDismiss?: () => void } = {}) {
  const ask = askFaceAssistant;
  const [open, setOpen] = useState(Boolean(onDismiss));
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([
    {
      role: "assistant",
      content:
        "Hi, I'm the FACE assistant. Ask me how FACE handles claims, approvals or the free trial.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open, onDismiss]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (onDismiss) onDismiss();
        else setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await ask({ data: { messages: visitorQuestions(next) } });
      setMessages([
        ...next,
        { role: "assistant", content: res.reply ?? res.error ?? "Please try again." },
      ]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "The assistant could not answer right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fx-chat">
      {open && (
        <div className="fx-chat-panel" role="dialog" aria-label="FACE assistant">
          <div className="fx-chat-head">
            <img src={faceLogo.url} alt="" width={32} height={32} />
            <strong>FACE assistant</strong>
            <button
              type="button"
              className="fx-chat-close"
              onClick={() => (onDismiss ? onDismiss() : setOpen(false))}
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </div>
          <div className="fx-chat-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`fx-chat-msg fx-chat-${m.role}`}>
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            ))}
            {loading && <div className="fx-chat-msg fx-chat-assistant fx-taupe">Thinking…</div>}
          </div>
          <form className="fx-chat-form" onSubmit={send}>
            <label htmlFor="fx-chat-input" className="sr-only">
              Your question
            </label>
            <input
              id="fx-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={2000}
              placeholder="Ask about FACE…"
              autoComplete="off"
            />
            <button
              type="submit"
              className="fx-btn fx-btn-primary"
              disabled={!input.trim() || loading}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
      {!onDismiss && (
        <button
          type="button"
          className="fx-chat-fab"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close FACE assistant" : "Open FACE assistant"}
        >
          <img src={faceLogo.url} alt="" width={64} height={64} />
        </button>
      )}
    </div>
  );
}
