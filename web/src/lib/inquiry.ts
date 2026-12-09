// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The information-request form of the Runink assistant. Validation only: nothing here is sent
// anywhere. The caller posts the parsed fields with sendInquiry() and may say "sent" only when
// the server answered success.
import { z } from "zod";

export const inquirySchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name.").max(120),
    email: z.string().trim().email("Enter a valid email address.").max(255),
    message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(2000),
    consent: z.literal(true, {
      errorMap: () => ({ message: "Please accept the privacy policy." }),
    }),
    // A field real visitors never see or fill. A bot that fills it is dropped without a word.
    website: z.string().max(0).optional(),
  })
  .strict();

export type InquiryFields = {
  name: string;
  email: string;
  message: string;
  consent: true;
};

export type InquiryCheck =
  { ok: true; data: InquiryFields } | { ok: false; spam: boolean; errors: Record<string, string> };

export function checkInquiry(raw: Record<string, unknown>): InquiryCheck {
  const filled = typeof raw["website"] === "string" && raw["website"].length > 0;
  if (filled) return { ok: false, spam: true, errors: {} };
  const parsed = inquirySchema.safeParse(raw);
  if (parsed.success) {
    const { name, email, message } = parsed.data;
    return { ok: true, data: { name, email, message, consent: true } };
  }
  const errors: Record<string, string> = {};
  parsed.error.issues.forEach((i) => {
    errors[String(i.path[0] ?? "form")] ??= i.message;
  });
  return { ok: false, spam: false, errors };
}
