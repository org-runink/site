import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { askLibrariesAssistant } from "@/lib/assistant-client";
import { visitorQuestions } from "@/lib/assistant-input";
import riverLogo from "@/assets/runink-logo-river_runi.png.asset.json";

type Turn = { role: "user" | "assistant"; content: string };

export function LibrariesChatbot({ onDismiss }: { onDismiss?: () => void } = {}) {
  const ask = askLibrariesAssistant;
  const [open, setOpen] = useState(Boolean(onDismiss));
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([
    {
      role: "assistant",
      content:
        "Hi, I’m the RIVER assistant. Ask me about installing our Arch Linux OS or about RUNI’s Go packages.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const close = () => {
    if (onDismiss) {
      onDismiss();
      return;
    }
    setOpen(false);
    launcher.current?.focus();
  };
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, loading, open]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open, onDismiss]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy.current) return;
    busy.current = true;
    const next: Turn[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const result = await ask({ data: { messages: visitorQuestions(next) } });
      setMessages([
        ...next,
        { role: "assistant", content: [result.reply, result.error].filter(Boolean).join("\n\n") },
      ]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "I couldn’t answer right now. Please consult the installation guide or contact@runink.org.",
        },
      ]);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  return (
    <div className="fx-chat libraries-chat">
      {open && (
        <div
          id="libraries-chat-panel"
          className="fx-chat-panel"
          role="dialog"
          aria-label="RIVER and RUNI assistant"
        >
          <div className="fx-chat-head">
            <img src={riverLogo.url} alt="" width={36} height={36} />
            <div className="min-w-0">
              <strong>RIVER assistant</strong>
              <small>RIVER OS & RUNI packages</small>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="fx-chat-close"
              onClick={close}
              aria-label="Close assistant"
            >
              <X size={18} />
            </Button>
          </div>
          <div
            className="fx-chat-list"
            ref={list}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message, i) => (
              <div key={i} className={`fx-chat-msg fx-chat-${message.role}`}>
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            ))}
            {loading && (
              <div className="fx-chat-msg fx-chat-assistant" role="status">
                Checking the product guidance…
              </div>
            )}
          </div>
          <form className="fx-chat-form" onSubmit={send}>
            <label htmlFor="libraries-question" className="sr-only">
              Your question about RIVER or RUNI
            </label>
            <input
              id="libraries-question"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={2000}
              placeholder="Ask about RIVER or RUNI…"
              autoComplete="off"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || loading}
              aria-label="Send question"
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}
      {!onDismiss && (
        <Button
          ref={launcher}
          variant="ghost"
          className="fx-chat-fab"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          aria-controls="libraries-chat-panel"
          aria-label={open ? "Close RIVER assistant" : "Open RIVER assistant"}
        >
          <img src={riverLogo.url} alt="" width={64} height={64} />
        </Button>
      )}
    </div>
  );
}
