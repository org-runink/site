// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The pacing of an assistant answer. The service replies in one piece; the page shows it the way a
// person speaks: a word at a time, with a breath at a comma and a longer one at a full stop.
// Every number lives here so all the assistants of the site share one rhythm.

/** The typing indicator stays up at least this long (the floor in assistant-client.ts). */
export const TYPING_MIN_MS = 1500;
/** One word every tick. */
export const WORD_TICK_MS = 40;
/** Extra wait after a word ending in , ; : */
export const PAUSE_MINOR_MS = 160;
/** Extra wait after a word ending in . ! ? and after a paragraph break. */
export const PAUSE_MAJOR_MS = 320;
/** The panel follows the reveal only while the reader is within this distance of the bottom. */
export const FOLLOW_THRESHOLD_PX = 48;

/** Whole-word tokens, each carrying its trailing whitespace, so a word is never split. */
export function tokenize(text: string): string[] {
  return text.match(/\s*\S+\s*/g) ?? [];
}

/** The wait before the token that follows `token`. */
export function delayAfter(token: string): number {
  const word = token.trimEnd();
  const gap = token.slice(word.length);
  if (/\n\s*\n/.test(gap)) return WORD_TICK_MS + PAUSE_MAJOR_MS;
  // Look through closing quotes and brackets: `done.)` and `"yes."` still end a sentence.
  const last = word.replace(/["'”’)\]*_`]+$/, "").slice(-1);
  if (".!?…".includes(last) && last !== "") return WORD_TICK_MS + PAUSE_MAJOR_MS;
  if (",;:".includes(last) && last !== "") return WORD_TICK_MS + PAUSE_MINOR_MS;
  return WORD_TICK_MS;
}

function count(s: string, needle: string): number {
  return s.split(needle).length - 1;
}

/**
 * Makes a half-revealed markdown text safe to render: drops a dangling marker or an empty list
 * bullet at the end and closes an open code fence, backtick or bold span. For display only; the
 * stored text is never changed.
 */
export function closeMarkers(partial: string): string {
  let s = partial.replace(/(^|\n)[ \t]*(?:[-*+]|\d+[.)])[ \t]*$/, "$1");
  if (count(s, "```") % 2 === 1) return s.trimEnd() + "\n```";
  const noFences = s;
  if (count(noFences, "**") % 2 === 1) {
    s = /\*\*\s*$/.test(s) ? s.replace(/\*\*\s*$/, "") : s.trimEnd() + "**";
  }
  const ticks = count(s.replace(/\*\*/g, ""), "`");
  if (ticks % 2 === 1) {
    s = /`\s*$/.test(s) ? s.replace(/`\s*$/, "") : s.trimEnd() + "`";
  }
  return s;
}
