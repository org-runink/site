import { AssistantPanel } from "@/components/assistant/AssistantPanel";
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
