import { AssistantPanel } from "./AssistantPanel";
import { ChatLauncher } from "./ChatLauncher";
import { askRuninkAssistant } from "@/lib/assistant-client";
import logo from "@/assets/runink-logo.png.asset.json";

/** The general Runink assistant: overall information, and information requests. */
export function RuninkChatbot({ onDismiss }: { onDismiss: () => void }) {
  return (
    <AssistantPanel
      name="Runink assistant"
      logo={logo.url}
      ask={askRuninkAssistant}
      inquiryKind="reception"
      onDismiss={onDismiss}
      intro="Hi, I'm the Runink assistant. Ask me about our products, or send an information request and our team will pick it up."
      placeholder="Ask about Runink…"
    />
  );
}

/** The same assistant behind a corner launcher, for pages that have no chat of their own. */
export function RuninkLauncher() {
  return <ChatLauncher label="Runink assistant" logo={logo.url} Panel={RuninkChatbot} />;
}
