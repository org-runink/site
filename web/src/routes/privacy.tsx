import { createFileRoute, Link } from "@tanstack/react-router";
import { SubPage } from "@/components/SiteChrome";
import { CONTACT_EMAIL } from "@/data/site";
import { OPEN_COOKIE_SETTINGS } from "@/components/consent/ConsentManager";
import { privacyPolicy } from "@/data/privacy";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Privacy and cookie policy — RUNINK" },
      { name: "description", content: "How RUNINK handles your data and cookies on runink.org." },
      { property: "og:title", content: "Privacy and cookie policy — RUNINK" },
      {
        property: "og:description",
        content: "How RUNINK handles your data and cookies on runink.org.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://runink.org/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  const mail = (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-amber-bright underline underline-offset-4 hover:text-ink"
    >
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <SubPage crumb="Privacy Policy" badge="Privacy" badgeTone="olive">
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 pb-8 border-b border-hair">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink mb-4">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              Legal
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              Privacy and cookie policy
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              What RUNINK collects on runink.org, why, and the choices you have.
            </p>
          </div>

          {/* Identity Summary Card */}
          <div className="rounded-2xl bg-surface border border-hair p-6 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-amber-bright">
                Operator
              </div>
              <div className="text-sm font-semibold text-ink mt-1">{privacyPolicy.companyName}</div>
              <div className="text-xs text-ink-muted mt-0.5">
                Canadian Corp. #{privacyPolicy.corporationNumber}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-amber-bright">
                Registered office
              </div>
              <div className="text-xs text-ink-muted mt-1 leading-relaxed">
                {privacyPolicy.registeredOffice}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-olive-bright">
                Demo enquiry retention
              </div>
              <div className="text-sm font-semibold text-ink mt-1">
                Maximum {privacyPolicy.demoRetentionDays} days
              </div>
              <div className="text-xs text-ink-muted mt-0.5">Used only to answer you</div>
            </div>
          </div>

          <div className="space-y-10 text-sm sm:text-base text-ink-muted leading-relaxed">
            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                Who we are
              </h2>
              <p className="mb-3">
                This site is operated by {privacyPolicy.companyName}, trading as RUNINK, a Canadian
                corporation (number {privacyPolicy.corporationNumber}). Our registered office is{" "}
                {privacyPolicy.registeredOffice}.
              </p>
              <p>
                You can verify our company details in the{" "}
                <a
                  href={privacyPolicy.registryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-bright underline underline-offset-4 hover:text-ink"
                >
                  Corporations Canada registry
                </a>
                . For any privacy question or request, write to {mail}.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                Demo and contact requests
              </h2>
              <p className="mb-3">
                When you send the{" "}
                <Link
                  to="/contact"
                  search={{}}
                  className="text-amber-bright underline underline-offset-4 hover:text-ink"
                >
                  contact form
                </Link>
                , we store your first and last name, company, job title, business email, optional
                phone number, the product and request type you chose, and your message. We use them
                only to answer you. They cannot be read through the site.
              </p>
              <p>
                Our retention policy for initial demo enquiry records is a maximum of{" "}
                {privacyPolicy.demoRetentionDays} days from submission. We keep only the information
                needed to respond, not for an ongoing marketing list. Please do not include shipment
                records, credentials or other sensitive information in your enquiry.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                Product assistants
              </h2>
              <p>
                The FACE, TIDDE and Libraries assistants send the questions you type to an AI model
                provider to generate the answer. Conversations are kept only in your open browser
                tab and disappear when you reload. Please don’t type personal or confidential
                information.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                Visit statistics
              </h2>
              <p className="mb-3">
                Our hosting provider records how the site is used: pages visited, where visitors
                came from, their country, browser, operating system and device type, how long they
                stay, how fast pages load, errors, and which buttons and links are clicked. This
                uses no cookies, stores nothing on your device, doesn’t keep IP addresses and
                doesn’t identify you. Detailed data is kept for 90 days and daily summaries for a
                year.
              </p>
              <p>
                Where we ask first, we record clicks and other actions only after you accept.
                Elsewhere, we record them until you say no. If your browser sends a Global Privacy
                Control signal, we never record them. We count basic visit statistics for every
                visitor, whatever you choose on our cookie banner: pages visited, time on page, page
                speed and errors.
              </p>
            </section>

            <section className="rounded-2xl bg-surface border border-hair p-6">
              <h2 className="font-display font-bold text-xl text-ink mb-2">Cookies and storage</h2>
              <p className="text-sm text-ink-muted mb-3">
                Our hosting provider sets one strictly necessary cookie. It makes sure every page
                you load comes from the same version of the site. It holds no information about you
                and expires within 7 days.
              </p>
              <p className="text-sm text-ink-muted mb-4">
                Your consent choices are saved in your browser for 6 months after you reject and 12
                months after you accept. Typefaces are served directly from this site with no
                third-party font requests.
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
                className="px-4 py-2 rounded-lg bg-olive hover:bg-olive/90 border border-olive-bright/30 text-xs font-semibold text-ink transition-colors cursor-pointer"
              >
                Change cookie settings
              </button>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">Our apps</h2>
              <p className="mb-4">
                Each Runink app has its own privacy policy, plus a dedicated account deletion
                process:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <Link
                  to="/face-privacy"
                  className="px-4 py-3 rounded-xl bg-surface border border-hair hover:border-amber-bright/40 text-center text-xs font-semibold text-ink transition-colors"
                >
                  FACE Privacy
                </Link>
                <Link
                  to="/tidde-privacy"
                  className="px-4 py-3 rounded-xl bg-surface border border-hair hover:border-olive-bright/40 text-center text-xs font-semibold text-ink transition-colors"
                >
                  TIDDE Privacy
                </Link>
                <Link
                  to="/luna-privacy"
                  className="px-4 py-3 rounded-xl bg-surface border border-hair hover:border-amber-bright/40 text-center text-xs font-semibold text-ink transition-colors"
                >
                  LUNA Privacy
                </Link>
                <Link
                  to="/pulse-privacy"
                  className="px-4 py-3 rounded-xl bg-surface border border-hair hover:border-amber-bright/40 text-center text-xs font-semibold text-ink transition-colors"
                >
                  PULSE Privacy
                </Link>
                <Link
                  to="/account-deletion"
                  className="px-4 py-3 rounded-xl bg-amber/65 border border-amber-bright/25 hover:bg-amber text-center text-xs font-semibold text-ink transition-colors"
                >
                  Delete account
                </Link>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                Your rights
              </h2>
              <p>
                You can ask to access, correct or delete the data you sent us, or object to its use,
                by writing to {mail}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </SubPage>
  );
}
