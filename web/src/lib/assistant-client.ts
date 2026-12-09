// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The browser side of the page assistants, the information request and the contact form.
//
// Contract of the site-chat service (the endpoint in public/site-config.json is its base URL):
//   POST <endpoint>/site-chat/runink/v1/message
//     { kind: "pulse"|"face"|"tidde"|"river"|"reception", messages: [{role, content}], page, lang }
//     last message is the visitor's, at most 2000 characters, at most 20 messages
//     200 { reply, persona, notice, tools, disclosed }   refusals also come back 200 with fixed copy
//     200 may also carry restricted: true (absent = false); unknown fields are ignored
//     400 / 403 / 413 / 415 are shown as the neutral "not available right now" state
//     429 { error: "rate_limited", retry_after }         503 { error: "unavailable" }
//   POST <endpoint>/site-chat/runink/v1/inquiry
//     { name, email, message, kind, page, consent: true }
//     202 { reference } only after the request is stored
// The contact form keeps its own endpoint (contact.endpoint) and its own shape.
// Origin is checked by the service, so the browser sends no key.

import { CONTACT_ADDRESS, loadSiteConfig } from "./site-config";
import type { VisitorTurn } from "./assistant-input";
import type { Workflow } from "./workflow";

export const NOT_AVAILABLE = `The assistant is not available yet. Please write to ${CONTACT_ADDRESS}.`;
/** A request the service refused outright (bad shape, wrong origin, too large): neutral wording. */
export const NOT_AVAILABLE_NOW = `The assistant is not available right now. Please write to ${CONTACT_ADDRESS}.`;
const FAILED = "The assistant could not answer right now. Please try again.";
const MESSAGE_PATH = "/site-chat/runink/v1/message";
const INQUIRY_PATH = "/site-chat/runink/v1/inquiry";

export type ChatKind = "pulse" | "face" | "tidde" | "river" | "reception";
export type ChatResult = {
  reply: string | null;
  error: string | null;
  /** Shown once above the reply when another specialist was brought in. */
  notice?: string | null;
  /** True only when the service said so. The page shows the neutral reply and the request form, nothing more. */
  restricted?: boolean;
};
export type InquiryOutcome =
  { status: "received"; reference: string } | { status: "failed" } | { status: "unavailable" };

const LANGS = ["en", "fr", "es", "pt"];
function pageLang(): string {
  const raw =
    (typeof document !== "undefined" && document.documentElement.lang) ||
    (typeof navigator !== "undefined" && navigator.language) ||
    "en";
  const code = raw.slice(0, 2).toLowerCase();
  return LANGS.includes(code) ? code : "en";
}
function pagePath(): string {
  if (typeof location === "undefined") return "/";
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const p = location.pathname.startsWith(base)
    ? location.pathname.slice(base.length)
    : location.pathname;
  return (p || "/").slice(0, 200);
}

async function endpointFor(path: string): Promise<string | null> {
  const cfg = await loadSiteConfig();
  if (!cfg.assistant) return null;
  return cfg.assistant.endpoint.replace(/\/+$/, "") + path;
}

async function chat(kind: ChatKind, turns: VisitorTurn[]): Promise<ChatResult> {
  const url = await endpointFor(MESSAGE_PATH);
  if (!url) return { reply: null, error: NOT_AVAILABLE };
  const messages = turns.slice(-20);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind, messages, page: pagePath(), lang: pageLang() }),
    });
    if (res.status === 503) return { reply: null, error: NOT_AVAILABLE };
    if (res.status === 400 || res.status === 403 || res.status === 413 || res.status === 415)
      return { reply: null, error: NOT_AVAILABLE_NOW };
    if (res.status === 429) {
      const body = (await res.json().catch(() => ({}))) as { retry_after?: unknown };
      const wait = typeof body.retry_after === "number" ? Math.ceil(body.retry_after) : 0;
      return {
        reply: null,
        error:
          wait > 0
            ? `That is a lot of questions at once. Please try again in ${wait} seconds.`
            : "That is a lot of questions at once. Please try again shortly.",
      };
    }
    if (!res.ok) return { reply: null, error: FAILED };
    const body = (await res.json()) as { reply?: unknown; notice?: unknown; restricted?: unknown };
    if (typeof body.reply !== "string" || !body.reply) return { reply: null, error: FAILED };
    return {
      reply: body.reply,
      error: null,
      notice: typeof body.notice === "string" && body.notice ? body.notice : null,
      restricted: body.restricted === true,
    };
  } catch {
    return { reply: null, error: FAILED };
  }
}

type AskArgs = { data: { messages: VisitorTurn[] } };
export const askFaceAssistant = ({ data }: AskArgs) => chat("face", data.messages);
export const askTiddeAssistant = ({ data }: AskArgs) => chat("tidde", data.messages);
export const askLibrariesAssistant = ({ data }: AskArgs) => chat("river", data.messages);
export const askPulseAssistant = ({ data }: AskArgs) => chat("pulse", data.messages);
export const askRuninkAssistant = ({ data }: AskArgs) => chat("reception", data.messages);

/**
 * An information request typed into the Runink assistant. "received" only when the service
 * stored it (202 with a reference). It is never reported as emailed: there is no mail step yet.
 */
export async function sendInquiry(
  fields: { name: string; email: string; message: string; consent: true },
  kind: ChatKind = "reception",
): Promise<InquiryOutcome> {
  const url = await endpointFor(INQUIRY_PATH);
  if (!url) return { status: "unavailable" };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...fields, kind, page: pagePath() }),
    });
    if (res.status === 503) return { status: "unavailable" };
    if (res.status !== 202) return { status: "failed" };
    const body = (await res.json().catch(() => null)) as { reference?: unknown } | null;
    return typeof body?.reference === "string" && body.reference
      ? { status: "received", reference: body.reference }
      : { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}

/** The workflow advisor has no contract on the site-chat service yet, so it says so. */
export async function recommendFaceWorkflow(_args: {
  data: { needs: string };
}): Promise<{ workflow: Workflow | null; error: string | null }> {
  return { workflow: null, error: NOT_AVAILABLE };
}

/** "unavailable" means no endpoint is configured, so the page can name the address instead. */
export async function sendContactRequest(
  fields: Record<string, unknown>,
): Promise<"sent" | "failed" | "unavailable"> {
  const cfg = await loadSiteConfig();
  if (!cfg.contact) return "unavailable";
  try {
    const res = await fetch(cfg.contact.endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "contact", ...fields }),
    });
    if (!res.ok) return "failed";
    const body = (await res.json()) as { ok?: unknown };
    return body.ok === true ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
