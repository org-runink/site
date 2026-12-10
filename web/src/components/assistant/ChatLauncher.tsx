import { useRef, useState, type ComponentType } from "react";
import { Button } from "@/components/ui/button";

/**
 * A corner launcher for a panel that has no launcher of its own (the panels in AssistantPanel are
 * opened from the home picker). Closed it is a button; open it is the panel. Whether the assistant
 * can answer is the panel's business: until the service answers it says so and offers the address.
 */
export function ChatLauncher({
  label,
  logo,
  Panel,
}: {
  label: string;
  logo: string;
  Panel: ComponentType<{ onDismiss: () => void }>;
}) {
  const [open, setOpen] = useState(false);
  const fab = useRef<HTMLButtonElement>(null);
  const dismiss = () => {
    setOpen(false);
    requestAnimationFrame(() => fab.current?.focus());
  };
  if (open) {
    return (
      <div className="home-chat-face">
        <Panel onDismiss={dismiss} />
      </div>
    );
  }
  return (
    <div className="home-chat-face">
      <div className="fx-chat">
        <Button
          ref={fab}
          variant="ghost"
          className="fx-chat-fab"
          onClick={() => setOpen(true)}
          aria-label={`Open ${label}`}
        >
          <img src={logo} alt="" width={64} height={64} />
        </Button>
      </div>
    </div>
  );
}
