// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The browser side of the page assistants and the contact form.
//
// Contract the endpoint must meet (owner decision: which service answers it):
//   POST <endpoint>   header X-Runink-Site-Key   JSON body { kind, ...payload }
//   kind "face" | "tidde" | "libraries"  payload { messages: [{role:"user", content}] }  -> { reply }
//   kind "face-workflow"                 payload { needs }                                -> { workflow }
//   kind "contact"                       payload the contact fields                       -> { ok: true }
// A failure is any non-2xx answer or a body without the field above.

import { CONTACT_ADDRESS, loadSiteConfig } from "./site-config";
import type { VisitorTurn } from "./assistant-input";
import type { Workflow } from "./workflow";

export const NOT_AVAILABLE = `The assistant is not available yet. Please write to ${CONTACT_ADDRESS}.`;
const FAILED = "The assistant could not answer right now. Please try again.";

type Reply = Record<string, unknown>;

/** undefined: no endpoint configured. null: the call failed. Otherwise the JSON body. */
async function post(
  kind: string,
  payload: Record<string, unknown>,
  which: "assistant" | "contact",
): Promise<Reply | null | undefined> {
  const cfg = await loadSiteConfig();
  const target = cfg[which];
  if (!target) return undefined;
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (which === "assistant" && cfg.assistant) headers["x-runink-site-key"] = cfg.assistant.siteKey;
  try {
    const res = await fetch(target.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ kind, ...payload }),
    });
    if (!res.ok) return null;
    return (await res.json()) as Reply;
  } catch {
    return null;
  }
}

async function chat(kind: "face" | "tidde" | "libraries", messages: VisitorTurn[]) {
  const body = await post(kind, { messages }, "assistant");
  if (body === undefined) return { reply: null, error: NOT_AVAILABLE };
  if (body === null || typeof body["reply"] !== "string" || !body["reply"])
    return { reply: null, error: FAILED };
  return { reply: body["reply"], error: null };
}

export const askFaceAssistant = ({ data }: { data: { messages: VisitorTurn[] } }) =>
  chat("face", data.messages);
export const askTiddeAssistant = ({ data }: { data: { messages: VisitorTurn[] } }) =>
  chat("tidde", data.messages);
export const askLibrariesAssistant = ({ data }: { data: { messages: VisitorTurn[] } }) =>
  chat("libraries", data.messages);

export async function recommendFaceWorkflow({
  data,
}: {
  data: { needs: string };
}): Promise<{ workflow: Workflow | null; error: string | null }> {
  const body = await post("face-workflow", { needs: data.needs }, "assistant");
  if (body === undefined) return { workflow: null, error: NOT_AVAILABLE };
  if (body === null || typeof body["workflow"] !== "object" || body["workflow"] === null)
    return { workflow: null, error: FAILED };
  return { workflow: body["workflow"] as Workflow, error: null };
}

/** "unavailable" means no endpoint is configured, so the page can name the address instead. */
export async function sendContactRequest(
  fields: Record<string, unknown>,
): Promise<"sent" | "failed" | "unavailable"> {
  const body = await post("contact", fields, "contact");
  if (body === undefined) return "unavailable";
  return body && body["ok"] === true ? "sent" : "failed";
}
