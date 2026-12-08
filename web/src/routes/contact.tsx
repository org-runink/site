import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { SubPage } from "@/components/SiteChrome";
import { sendContactRequest } from "@/lib/assistant-client";
import { contactDefaults, productOptions, requestTypes, CONTACT_EMAIL } from "@/data/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { product?: string | undefined; intent?: string | undefined } => ({
    product: typeof s["product"] === "string" ? s["product"] : undefined,
    intent: typeof s["intent"] === "string" ? s["intent"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Request a demo — RUNINK" },
      { name: "description", content: "Request a RUNINK demo, a quote or a partnership. Choose the product and tell us about your operation." },
      { property: "og:title", content: "Request a demo — RUNINK" },
      { property: "og:description", content: "Request a demo, a quote or a partnership with RUNINK." },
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
    const parsed = schema.safeParse({ ...raw, phone: raw["phone"] || undefined, consent: fd.get("consent") === "on" });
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

  const field = (name: string, label: string, type = "text", required = true) => (
    <label className="sub-field">
      <span>{label}{required ? "" : " (optional)"}</span>
      <input name={name} type={type} aria-invalid={!!errors[name]} aria-describedby={`${name}-err`} />
      {errors[name] && <small id={`${name}-err`} className="sub-error">{errors[name]}</small>}
    </label>
  );

  return (
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Contact</p>
        <h1>Request a demo</h1>
        <p className="sub-lead">Tell us about your operation and leave your business email for follow-up.</p>
      </section>
      <section className="sub-section contact-layout">
        {state === "sent" ? (
          <div className="cycle-card" role="status"><h2>Thank you</h2><p>Your request has been saved for the RUNINK team to review.</p></div>
        ) : (
          <form className="sub-form" onSubmit={submit} noValidate>
            {field("first_name", "First name")}
            {field("last_name", "Last name")}
            {field("company", "Company")}
            {field("job_title", "Job title")}
            {field("email", "Business email", "email")}
            {field("phone", "Phone", "tel", false)}
            <label className="sub-field">
              <span>Product of interest</span>
              <select name="product" defaultValue={defaults.product}>
                <option value="">Choose…</option>
                {productOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {errors["product"] && <small className="sub-error">{errors["product"]}</small>}
            </label>
            <label className="sub-field">
              <span>Request type</span>
              <select name="request_type" defaultValue={defaults.intent}>
                {requestTypes.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            <label className="sub-field sub-field-wide">
              <span>Message</span>
              <textarea name="message" rows={5} aria-invalid={!!errors["message"]} />
              {errors["message"] && <small className="sub-error">{errors["message"]}</small>}
            </label>
            <label className="sub-check sub-field-wide">
              <input type="checkbox" name="consent" />
              <span>I agree that RUNINK stores this request to reply to me, as described in the <Link to="/privacy">privacy policy</Link>.</span>
            </label>
            {errors["consent"] && <small className="sub-error sub-field-wide">{errors["consent"]}</small>}
            {state === "unavailable" && <p className="sub-error sub-field-wide" role="alert">The request form is not available yet. Please write to {CONTACT_EMAIL}.</p>}
            {state === "error" && <p className="sub-error sub-field-wide" role="alert">The request could not be sent. Please try again, or write to {CONTACT_EMAIL}.</p>}
            <button type="submit" className="sub-btn sub-field-wide" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send the request"}
            </button>
          </form>
        )}
        <aside className="cycle-card contact-aside">
          <h3>Other ways to reach us</h3>
          <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </aside>
      </section>
    </SubPage>
  );
}
