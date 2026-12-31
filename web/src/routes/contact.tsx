import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { sendContactRequest } from "@/lib/assistant-client";
import { CONTACT_EMAIL, contactDefaults, productOptions, requestTypes } from "@/data/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  validateSearch: (
    s: Record<string, unknown>,
  ): { product?: string | undefined; intent?: string | undefined } => ({
    product: typeof s["product"] === "string" ? s["product"] : undefined,
    intent: typeof s["intent"] === "string" ? s["intent"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Request a demo — RUNINK" },
      {
        name: "description",
        content:
          "Request a RUNINK demo, a quote or a partnership. Choose the product and tell us about your operation.",
      },
      { property: "og:title", content: "Request a demo — RUNINK" },
      {
        property: "og:description",
        content: "Request a demo, a quote or a partnership with RUNINK.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/contact" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  first_name: z.string().trim().min(1, "Enter your first name.").max(100),
  last_name: z.string().trim().min(1, "Enter your last name.").max(100),
  company: z.string().trim().min(1, "Enter your company.").max(200),
  job_title: z.string().trim().min(1, "Enter your job title.").max(200),
  email: z.string().trim().email("Enter a valid business email.").max(255),
  phone: z.string().trim().max(40).optional(),
  product: z.string().min(1, "Choose a product."),
  request_type: z.string().min(1, "Choose a request type."),
  message: z.string().trim().min(1, "Enter a message.").max(3000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please accept the privacy policy." }) }),
});

function Contact() {
  const search = Route.useSearch();
  const defaults = contactDefaults(search);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "unavailable">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse({
      ...raw,
      phone: raw["phone"] || undefined,
      consent: fd.get("consent") === "on",
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] ??= i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("sending");
    const outcome = await sendContactRequest({ ...parsed.data, phone: parsed.data.phone ?? null });
    setState(outcome === "sent" ? "sent" : outcome === "unavailable" ? "unavailable" : "error");
  };

  const inputClass =
    "rounded-lg bg-ground border border-hair focus:border-olive-bright focus:ring-1 focus:ring-olive-bright focus:outline-none text-sm text-ink placeholder:text-ink-muted/50 px-3.5 py-2.5";

  const field = (
    name: string,
    label: string,
    placeholder: string,
    type = "text",
    required = true,
  ) => (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-ink">
        {label}
        {required ? null : <span className="text-ink-muted font-normal"> (optional)</span>}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        className={inputClass}
      />
      {errors[name] && (
        <small id={`${name}-err`} className="text-xs text-amber-bright">
          {errors[name]}
        </small>
      )}
    </label>
  );

  return (
    <SubPage crumb="Contact" badge="Request a Demo" badgeTone="olive">
      {/* Hero */}
      <section className="relative border-b border-hair grid-backdrop overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-olive/20 via-transparent to-ground pointer-events-none" />
        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink mb-5">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              Contact
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              Request a demo
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Tell us about your operation and leave your business email for follow-up.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Aside */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {state === "sent" ? (
              <div
                className="rounded-2xl bg-surface border border-olive-bright/40 p-8 flex flex-col gap-4"
                role="status"
              >
                <div className="w-11 h-11 rounded-xl bg-olive/65 border border-olive-bright/30 flex items-center justify-center text-ink">
                  <CheckCircle2 size={22} aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-2xl text-ink">Thank you</h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  Your request has been saved for the RUNINK team to review. We will reply by email.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setState("idle")}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated border border-hair hover:border-olive-bright/40 text-xs font-medium text-ink transition-colors cursor-pointer"
                  >
                    Send another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="rounded-2xl bg-surface border border-hair p-6 sm:p-8 relative overflow-hidden"
                onSubmit={submit}
                noValidate
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-copper to-olive" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {field("first_name", "First name", "Alex")}
                  {field("last_name", "Last name", "Rivera")}
                  {field("company", "Company", "Northside Freight")}
                  {field("job_title", "Job title", "Head of Operations")}
                  {field("email", "Business email", "alex@company.com", "email")}
                  {field("phone", "Phone", "+1 555 010 2400", "tel", false)}

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-ink">Product of interest</span>
                    <select name="product" defaultValue={defaults.product} className={inputClass}>
                      <option value="">Choose…</option>
                      {productOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {errors["product"] && (
                      <small className="text-xs text-amber-bright">{errors["product"]}</small>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-ink">Request type</span>
                    <select
                      name="request_type"
                      defaultValue={defaults.intent}
                      className={inputClass}
                    >
                      {requestTypes.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="sm:col-span-2 flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-ink">Message</span>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell us about one lane, one claim, or what you want to connect first..."
                      aria-invalid={!!errors["message"]}
                      className={inputClass}
                    />
                    {errors["message"] && (
                      <small className="text-xs text-amber-bright">{errors["message"]}</small>
                    )}
                  </label>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="inline-flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        className="mt-0.5 rounded bg-ground border-hair text-olive focus:ring-olive-bright"
                      />
                      <span className="text-xs text-ink-muted leading-relaxed">
                        I agree that RUNINK stores this request to reply to me, as described in the{" "}
                        <Link
                          to="/privacy"
                          className="text-ink underline underline-offset-4 hover:text-amber-bright"
                        >
                          privacy policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors["consent"] && (
                      <small className="text-xs text-amber-bright">{errors["consent"]}</small>
                    )}
                  </div>

                  {state === "unavailable" && (
                    <p
                      className="sm:col-span-2 rounded-lg bg-amber/25 border border-amber-bright/40 px-4 py-3 text-xs text-amber-bright"
                      role="alert"
                    >
                      The request form is not available yet. Please write to{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  )}
                  {state === "error" && (
                    <p
                      className="sm:col-span-2 rounded-lg bg-amber/25 border border-amber-bright/40 px-4 py-3 text-xs text-amber-bright"
                      role="alert"
                    >
                      The request could not be sent. Please try again, or write to{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  )}

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/35 font-semibold text-sm shadow-lg transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <span>{state === "sending" ? "Sending…" : "Send the request"}</span>
                      <Send size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-2xl bg-surface border border-hair p-6 flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-olive/65 border border-olive-bright/25 flex items-center justify-center text-ink">
                <Mail size={19} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-ink">Other ways to reach us</h2>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  Prefer email directly? Write to us and the founder who designed the system will
                  reply.
                </p>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 font-mono text-sm text-amber-bright hover:text-ink underline underline-offset-4 transition-colors"
              >
                <span>{CONTACT_EMAIL}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl bg-surface border border-hair p-6 flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-olive-bright">
                What happens next
              </span>
              <ul className="space-y-3 text-sm text-ink-muted">
                {[
                  "Bring one lane, one claim, or one month of invoices.",
                  "We walk that real example end to end—no slide deck tour.",
                  "Nothing is paid before signature, and the 14-day trial is free.",
                ].map((line, i) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-md bg-olive/65 border border-olive-bright/25 flex items-center justify-center font-mono text-[11px] text-ink shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SubPage>
  );
}
