import { AssistantPanel } from "@/components/assistant/AssistantPanel";
import { ChatLauncher } from "@/components/assistant/ChatLauncher";
import { askPulseAssistant } from "@/lib/assistant-client";
import logo from "@/assets/runink-logo-pulse.png.asset.json";

export function PulseChatbot({ onDismiss }: { onDismiss: () => void }) {
  return (
    <AssistantPanel
      name="PULSE assistant"
      logo={logo.url}
      ask={askPulseAssistant}
      onDismiss={onDismiss}
      intro="Hi, I'm the PULSE assistant. Ask me about campaigns, leads, the digital twin or automation."
      placeholder="Ask about PULSE…"
    />
  );
}

/** The PULSE assistant behind a corner launcher, for the PULSE page. */
export function PulseLauncher() {
  return <ChatLauncher label="PULSE assistant" logo={logo.url} Panel={PulseChatbot} />;
}
