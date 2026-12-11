import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import { AssistantMessage } from "./AssistantMessage";
import { FOLLOW_THRESHOLD_PX } from "./reveal";
import { Send, X } from "lucide-react";
import { visitorQuestions, type VisitorTurn } from "@/lib/assistant-input";
import { CONTACT_ADDRESS, loadSiteConfig } from "@/lib/site-config";
import {
  NOT_AVAILABLE,
  NOT_AVAILABLE_NOW,
  sendInquiry,
  withTypingFloor,
  type ChatKind,
  type ChatResult,
} from "@/lib/assistant-client";
import { checkInquiry } from "@/lib/inquiry";

type Turn = { role: "user" | "assistant"; content: string };
type Ask = (args: { data: { messages: VisitorTurn[] } }) => Promise<ChatResult>;
type Sent = {
  state: "idle" | "sending" | "received" | "failed" | "unavailable";
  reference?: string;
};

export interface AssistantPanelProps {
  name: string;
  logo: string;
  intro: string;
  placeholder: string;
  ask: Ask;
  inquiryKind?: ChatKind;
  onDismiss: () => void;
}

/** The address, as a link a visitor can use whenever the assistant cannot answer. */
export function MailLink() {
  return <a href={`mailto:${CONTACT_ADDRESS}`}>{CONTACT_ADDRESS}</a>;
}

/**
 * A product assistant panel. Until the service answers, the panel says so plainly and offers the
 * address. Nothing is claimed as sent or received unless the service said so.
 */
export function AssistantPanel({
  name,
  logo,
  intro,
  placeholder,
  ask,
  inquiryKind,
  onDismiss,
}: AssistantPanelProps) {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [down, setDown] = useState<null | "yet" | "now">(null);
  const [mode, setMode] = useState<"chat" | "inquiry">("chat");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([{ role: "assistant", content: intro }]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Sent>({ state: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // The one assistant message (by index) still being revealed; null when none is.
  const [revealIdx, setRevealIdx] = useState<number | null>(null);
  // The full text of the last answer, set once it is complete, for assistive technology.
  const [announce, setAnnounce] = useState("");
  // Whether the reader is at (or near) the bottom, and so wants to be carried along.
  const followRef = useRef(true);

  useEffect(() => {
    void loadSiteConfig().then((c) => setConfigured(Boolean(c.assistant)));
  }, []);
  useEffect(() => {
    if (mode === "chat") inputRef.current?.focus();
  }, [mode]);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);
  function onListScroll() {
    const el = listRef.current;
    if (el)
      followRef.current = el.scrollHeight - el.scrollTop - el.clientHeight <= FOLLOW_THRESHOLD_PX;
  }
  function followReveal() {
    const el = listRef.current;
    if (el && followRef.current) el.scrollTop = el.scrollHeight;
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDismiss]);

  const unavailable = configured === false || down !== null;

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    if (revealIdx !== null) setAnnounce(messages[revealIdx]?.content ?? "");
    setRevealIdx(null);
    followRef.current = true;
    const next: Turn[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      // The indicator stays up at least TYPING_FLOOR_MS on every send, refusals and errors included.
      const res = await withTypingFloor(ask({ data: { messages: visitorQuestions(next) } }));
      if (res.error === NOT_AVAILABLE) setDown("yet");
      else if (res.error === NOT_AVAILABLE_NOW) setDown("now");
      setMessages([
        ...next,
        { role: "assistant", content: res.reply ?? res.error ?? "Please try again." },
      ]);
      // Only a real answer is revealed slowly. Errors, refusals and limits appear at once.
      if (res.reply) setRevealIdx(next.length);
      else setAnnounce(res.error ?? "Please try again.");
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "The assistant could not answer right now. Please try again.",
        },
      ]);
      setAnnounce("The assistant could not answer right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function submitInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const check = checkInquiry({
      name: fd.get("name") ?? "",
      email: fd.get("email") ?? "",
      message: fd.get("message") ?? "",
      consent: fd.get("consent") === "on",
    });
    if (!check.ok) {
      // Checking here only saves the visitor a round trip; the service validates again.
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setSent({ state: "sending" });
    const outcome = await sendInquiry(check.data, inquiryKind ?? "reception");
    if (outcome.status === "received") setSent({ state: "received", reference: outcome.reference });
    else setSent({ state: outcome.status });
    if (outcome.status === "unavailable") setDown("yet");
  }

  const field = (id: string, label: string, type = "text") => (
    <label className="asst-field" htmlFor={`asst-${id}`}>
      <span>{label}</span>
      <input
        id={`asst-${id}`}
        name={id}
        type={type}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `asst-${id}-err` : undefined}
        maxLength={id === "email" ? 255 : 120}
      />
      {errors[id] && (
        <small id={`asst-${id}-err`} className="asst-error">
          {errors[id]}
        </small>
      )}
    </label>
  );

  return (
    <div className="fx-chat asst-chat">
      <div className="fx-chat-panel" role="dialog" aria-label={name}>
        <div className="fx-chat-head">
          <img src={logo} alt="" width={32} height={32} />
          <strong>{name}</strong>
          <button
            type="button"
            className="fx-chat-close"
            onClick={onDismiss}
            aria-label="Close assistant"
          >
            <X size={18} />
          </button>
        </div>
        {unavailable && (
          <p className="asst-notice" role="status">
            {down === "now"
              ? "The assistant is not available right now."
              : "The assistant is not available yet."}{" "}
            Please write to <MailLink />.
          </p>
        )}
        {inquiryKind && (
          <div className="asst-tabs" role="tablist" aria-label="Assistant mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "chat"}
              onClick={() => setMode("chat")}
            >
              Ask
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "inquiry"}
              onClick={() => setMode("inquiry")}
            >
              Information request
            </button>
          </div>
        )}
        {mode === "chat" ? (
          <>
            <div className="fx-chat-list" ref={listRef} onScroll={onListScroll}>
              {messages.map((m, i) => (
                <div key={i} className={`fx-chat-msg fx-chat-${m.role}`}>
                  {m.role === "assistant" ? (
                    <AssistantMessage
                      text={m.content}
                      animate={i === revealIdx}
                      onTick={followReveal}
                      onDone={() => {
                        setRevealIdx(null);
                        setAnnounce(m.content);
                      }}
                    />
                  ) : (
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  )}
                </div>
              ))}
              {loading && (
                <div className="fx-chat-msg fx-chat-assistant" role="status">
                  Typing…
                </div>
              )}
            </div>
            <div className="sr-only" aria-live="polite">
              {announce}
            </div>
            <form className="fx-chat-form" onSubmit={send}>
              <label htmlFor="asst-chat-input" className="sr-only">
                Your question
              </label>
              <input
                id="asst-chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={2000}
                placeholder={placeholder}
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
          </>
        ) : (
          <form className="asst-inquiry" onSubmit={submitInquiry} noValidate aria-live="polite">
            {sent.state === "received" ? (
              <p role="status">
                Your request was received. Reference <strong>{sent.reference}</strong>. Keep it if
                you write to us about this.
              </p>
            ) : (
              <>
                <p>
                  Ask for information, a demo or a call. Your request is stored so we can answer it.
                </p>
                {field("name", "Your name")}
                {field("email", "Email", "email")}
                <label className="asst-field" htmlFor="asst-message">
                  <span>What would you like to know?</span>
                  <textarea
                    id="asst-message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    aria-invalid={!!errors["message"]}
                  />
                  {errors["message"] && <small className="asst-error">{errors["message"]}</small>}
                </label>
                <label className="asst-consent">
                  <input type="checkbox" name="consent" />
                  <span>
                    I agree that RUNINK stores this request to reply to me, as described in the{" "}
                    <a href={`${import.meta.env.BASE_URL}privacy`}>privacy policy</a>.
                  </span>
                </label>
                {errors["consent"] && <small className="asst-error">{errors["consent"]}</small>}
                <button
                  type="submit"
                  className="fx-btn fx-btn-primary asst-submit"
                  disabled={sent.state === "sending"}
                >
                  {sent.state === "sending" ? "Sending…" : "Send request"}
                </button>
                {sent.state === "unavailable" && (
                  <p role="status" className="asst-error">
                    Requests are not available yet. Please write to <MailLink />.
                  </p>
                )}
                {sent.state === "failed" && (
                  <p role="status" className="asst-error">
                    The request could not be stored. Nothing was sent. Please try again, or write to{" "}
                    <MailLink />.
                  </p>
                )}
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
