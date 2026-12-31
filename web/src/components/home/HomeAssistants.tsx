import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { FaceChatbot } from "@/components/face/FaceChatbot";
import { TiddeChatbot } from "@/components/tidde/TiddeChatbot";
import { LibrariesChatbot } from "@/components/libraries/LibrariesChatbot";
import { PulseChatbot } from "@/components/pulse/PulseChatbot";
import { RuninkChatbot } from "@/components/assistant/RuninkChatbot";
import pulseLogo from "@/assets/runink-logo-pulse.png.asset.json";
import runinkLogo from "@/assets/runink-logo.png.asset.json";
import faceLogo from "@/assets/runink-face-logo.png.asset.json";
import tiddeLogo from "@/assets/tidde-logo.png.asset.json";
import riverLogo from "@/assets/runink-logo-river_runi.png.asset.json";
import runiLogo from "@/assets/runink-runi-logo.png.asset.json";

type Assistant = "runink" | "face" | "pulse" | "tidde" | "libraries";
// Only products that already have a verified assistant are offered here.
const choices: { id: string; assistant: Assistant; name: string; logo: string; hint?: string }[] = [
  {
    id: "runink",
    assistant: "runink",
    name: "RUNINK",
    logo: runinkLogo.url,
    hint: "Overall questions and information requests",
  },
  { id: "face", assistant: "face", name: "FACE", logo: faceLogo.url },
  { id: "pulse", assistant: "pulse", name: "PULSE", logo: pulseLogo.url },
  { id: "tidde", assistant: "tidde", name: "TIDDE", logo: tiddeLogo.url },
  { id: "river", assistant: "libraries", name: "RIVER", logo: riverLogo.url },
  { id: "runi", assistant: "libraries", name: "RUNI", logo: runiLogo.url },
];

/** Homepage chatbot launcher: pick a product assistant, as on docs.runink.org. */
export function HomeAssistants() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<Assistant | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        launcher.current?.focus();
      }
    };
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !launcher.current?.contains(target)) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  const dismiss = () => {
    setActive(null);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  if (active === "face")
    return (
      <div className="home-chat-face">
        <FaceChatbot onDismiss={dismiss} />
      </div>
    );
  if (active === "tidde")
    return (
      <div className="home-chat-tidde">
        <TiddeChatbot onDismiss={dismiss} />
      </div>
    );
  if (active === "runink")
    return (
      <div className="home-chat-face">
        <RuninkChatbot onDismiss={dismiss} />
      </div>
    );
  if (active === "pulse")
    return (
      <div className="home-chat-face">
        <PulseChatbot onDismiss={dismiss} />
      </div>
    );
  if (active === "libraries") return <LibrariesChatbot onDismiss={dismiss} />;

  return (
    <div className="home-assist">
      {menu && (
        <div
          ref={panel}
          id="home-assist-menu"
          className="home-assist-menu"
          role="dialog"
          aria-labelledby="home-assist-title"
        >
          <h2 id="home-assist-title">Product chatbots</h2>
          <p>
            Choose a product assistant. Conversations stay in this tab and are cleared on reload.
          </p>
          <div className="home-assist-grid">
            {choices.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setMenu(false);
                  setActive(c.assistant);
                }}
              >
                <img src={c.logo} alt="" width={40} height={40} />
                <span>
                  <strong>{c.name}</strong>
                  <small>{c.hint ?? "Open assistant"}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="home-assist-launch">
        <span aria-hidden="true">Chatbot</span>
        <button
          ref={launcher}
          type="button"
          aria-label="Open product chatbots"
          aria-haspopup="dialog"
          aria-expanded={menu}
          aria-controls="home-assist-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <MessageCircle size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
