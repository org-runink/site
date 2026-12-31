import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, UserMinus } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { CONTACT_EMAIL } from "@/data/site";
import { privacyPolicy } from "@/data/privacy";

const title = "Legal disclaimer — RUNINK";
const description =
  "Legal information about RUNINK products, AI assistants, open-source software and professional services.";

export const Route = createFileRoute("/legal")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://runink.org/legal" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/legal" }],
  }),
  component: Legal,
});

function Legal() {
  const mail = (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-amber-bright underline underline-offset-4 hover:text-ink"
    >
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <SubPage crumb="Legal" badge="Legal" badgeTone="olive">
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 pb-8 border-b border-hair">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink mb-4">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              Legal
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              Legal disclaimer
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Our products, your decisions. The scope and limits of the information on runink.org.
            </p>
          </div>

          <div className="space-y-9 text-sm sm:text-base text-ink-muted leading-relaxed">
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">
                Publisher and contact
              </h2>
              <p>
                This site is operated by {privacyPolicy.companyName}, trading as RUNINK, a Canadian
                corporation (number {privacyPolicy.corporationNumber}). Registered office:{" "}
                {privacyPolicy.registeredOffice}. Questions about this disclaimer: {mail}.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">
                Information, not professional advice
              </h2>
              <p>
                Product descriptions, Lore articles, whitepapers, demonstrations and assistant
                answers provide general information. They are not legal, financial, tax, customs,
                security or compliance advice. Seek qualified advice appropriate to your
                circumstances before relying on them.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">
                Products and professional services
              </h2>
              <p className="mb-3">
                FACE, TIDDE and PULSE, and any audit, onboarding, support or other professional
                services, are subject to the applicable trial terms, software licence, order or
                service agreement. Those terms govern the engagement and prevail over this general
                disclaimer. This page does not create a contract or change an existing agreement.
              </p>
              <p>
                Confirm the scope, availability, deployment requirements, fees and deliverables
                before purchasing. Product information may change; a demonstration or feature shown
                as coming soon is not a commitment to deliver it by a particular date.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">
                Human approval and AI limitations
              </h2>
              <p className="mb-3">
                AI-generated findings, recommendations and drafts may contain errors, omissions or
                outdated information. Check the underlying evidence and the applicable rules before
                acting. An inability to assess something is not evidence that it is safe or
                compliant.
              </p>
              <p>
                For FACE, a person reviews and approves an action before it is sent, filed or
                booked. For TIDDE, a named person approves, or a limit you set in advance applies.
                For PULSE, nothing is posted or sent until a person approves it, unless you
                explicitly enable bounded automation. You remain responsible for the permissions,
                limits and decisions you authorise.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">RIVER and RUNI</h2>
              <p className="mb-3">
                RIVER is Runink’s Arch Linux operating system, offered through its installer. RUNI
                is a collection of Go packages licensed under Apache-2.0. Each component and
                dependency remains subject to its applicable licence, including its notices,
                permissions and warranty provisions.
              </p>
              <p>
                Installing an operating system or changing infrastructure can erase data or
                interrupt services. Follow the official installation documentation, confirm hardware
                compatibility, back up important data and test changes before production deployment.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">
                Intellectual property &amp; third-party links
              </h2>
              <p>
                RUNINK branding, puppy artwork and original site content are owned by RUNINK or used
                with permission. Third-party names and marks belong to their respective owners.
                Open-source rights are governed by the relevant licence; no additional licence to
                branding or other protected material is granted by this page.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-2">Privacy and updates</h2>
              <p>
                Our{" "}
                <Link
                  to="/privacy"
                  className="text-amber-bright underline underline-offset-4 hover:text-ink"
                >
                  privacy and cookie policy
                </Link>{" "}
                explains how this site handles enquiries, assistant questions, visit statistics and
                browser storage. We may update this disclaimer as our offerings change.
              </p>
            </section>

            {/* Account Deletion Callout */}
            <section
              id="account-deletion"
              className="rounded-2xl bg-surface border border-amber-bright/30 p-6 sm:p-8 relative overflow-hidden"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-copper to-olive" />
              <div className="flex items-start gap-4 mb-4">
                <span className="w-10 h-10 rounded-xl bg-amber/65 border border-amber-bright/25 flex items-center justify-center text-ink shrink-0">
                  <UserMinus size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display font-bold text-2xl text-ink">Delete your account</h2>
                  <p className="text-sm text-ink-muted mt-1">
                    How to ask Runink to delete your account and the data tied to it, for each
                    Runink app (FACE, TIDDE, LUNA, PULSE).
                  </p>
                </div>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed mb-5">
                Send your request from the business email associated with your account, naming the
                app(s) and workspace you want removed. We confirm deletion once completed.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/account-deletion"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/25 font-semibold text-sm transition-colors"
                >
                  <span>View account deletion instructions</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </SubPage>
  );
}
