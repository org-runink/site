// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
import ReactMarkdown from "react-markdown";
import { closeMarkers } from "./reveal";
import { useReveal } from "./useReveal";

/**
 * One assistant bubble. When `animate` is true the text is revealed word by word and a small
 * "Stop" control shows the full answer at once. Screen readers are not told per word: the panel
 * announces the full text once, when the reveal ends.
 */
export function AssistantMessage({
  text,
  animate,
  onTick,
  onDone,
}: {
  text: string;
  animate: boolean;
  onTick?: () => void;
  onDone?: () => void;
}) {
  const { shown, revealing, stop } = useReveal(text, animate, { onTick, onDone });
  return (
    <>
      <ReactMarkdown>{revealing ? closeMarkers(shown) : shown}</ReactMarkdown>
      {revealing && (
        <button type="button" className="asst-stop" onClick={stop} aria-label="Show full answer">
          Stop
        </button>
      )}
    </>
  );
}
