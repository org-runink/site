// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// Whether the service has told this tab it cannot continue a chat. The service decides; the page
// only remembers the answer for this tab so the chat input stays off across further sends and
// across the product assistants. The reason is never known to the page and never shown.

const KEY = "runink-chat-restricted";
let inMemory = false;

export function isChatRestricted(): boolean {
  if (inMemory) return true;
  try {
    return typeof sessionStorage !== "undefined" && sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function markChatRestricted(): void {
  inMemory = true;
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(KEY, "1");
  } catch {
    // Storage can be blocked; the in-memory flag still holds for the page's life.
  }
}

/** For tests: forget the answer. */
export function resetChatRestriction(): void {
  inMemory = false;
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(KEY);
  } catch {
    // nothing to clear
  }
}
