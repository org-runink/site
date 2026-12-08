import { createFileRoute, Link } from "@tanstack/react-router";
import { SubPage } from "@/components/SiteChrome";
import { CONTACT_EMAIL } from "@/data/site";
import { privacyPolicy } from "@/data/privacy";

const title = "Legal disclaimer — RUNINK";
const description = "Legal information about RUNINK products, AI assistants, open-source software and professional services.";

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
  return (
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Legal</p>
        <h1>Legal disclaimer</h1>
        <p className="sub-lead">Our products, your decisions. The scope and limits of the information on runink.org.</p>
      </section>
      <section className="sub-section legal-text">
        <h2>Publisher and contact</h2>
        <p>This site is operated by {privacyPolicy.companyName}, trading as RUNINK, a Canadian corporation (number {privacyPolicy.corporationNumber}). Registered office: {privacyPolicy.registeredOffice}. Questions about this disclaimer: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

        <h2>Information, not professional advice</h2>
        <p>Product descriptions, Lore articles, whitepapers, demonstrations and assistant answers provide general information. They are not legal, financial, tax, customs, security or compliance advice. Seek qualified advice appropriate to your circumstances before relying on them.</p>

        <h2>Products and professional services</h2>
        <p>FACE, TIDDE and PULSE, and any audit, onboarding, support or other professional services, are subject to the applicable trial terms, software licence, order or service agreement. Those terms govern the engagement and prevail over this general disclaimer. This page does not create a contract or change an existing agreement.</p>
        <p>Confirm the scope, availability, deployment requirements, fees and deliverables before purchasing. Product information may change; a demonstration or feature shown as coming soon is not a commitment to deliver it by a particular date.</p>

        <h2>Human approval and AI limitations</h2>
        <p>AI-generated findings, recommendations and drafts may contain errors, omissions or outdated information. Check the underlying evidence and the applicable rules before acting. An inability to assess something is not evidence that it is safe or compliant.</p>
        <p>For FACE, a person reviews and approves an action before it is sent, filed or booked. For TIDDE, a named person approves, or a limit you set in advance applies. For PULSE, nothing is posted or sent until a person approves it, unless you explicitly enable bounded automation. You remain responsible for the permissions, limits and decisions you authorise.</p>
        <p>The website assistants answer product questions; they do not operate your systems, file claims or approve transactions. Their answers are not binding quotations or commitments from RUNINK.</p>

        <h2>Illustrations and outcomes</h2>
        <p>Illustrative stories and scenarios are not customer testimonials or evidence of achieved results. Screenshots show a particular product view and may differ from your configuration. RUNINK does not guarantee a refund, saving, revenue increase, incident prevention, uninterrupted availability or compliance outcome merely because you use a product.</p>

        <h2>RIVER and RUNI</h2>
        <p>RIVER is Runink’s Arch Linux operating system, offered through its installer. RUNI is a collection of Go packages licensed under Apache-2.0. Each component and dependency remains subject to its applicable licence, including its notices, permissions and warranty provisions; this disclaimer does not replace those licences.</p>
        <p>Installing an operating system or changing infrastructure can erase data or interrupt services. Follow the official installation documentation, confirm hardware compatibility, back up important data and test changes before production deployment.</p>

        <h2>Third-party systems and links</h2>
        <p>External documentation, registries, marketplaces and other linked sites are controlled by their respective providers. Their terms and privacy practices apply. References to a third-party product do not imply an endorsement, partnership or guaranteed integration.</p>

        <h2>Intellectual property</h2>
        <p>RUNINK branding, puppy artwork and original site content are owned by RUNINK or used with permission. Third-party names and marks belong to their respective owners. Open-source rights are governed by the relevant licence; no additional licence to branding or other protected material is granted by this page.</p>

        <h2>Responsibility and applicable rights</h2>
        <p>We aim to keep this site accurate but cannot guarantee that every statement is complete, current or free from error. To the extent permitted by applicable law, we disclaim warranties concerning this informational site and responsibility for losses caused by reliance on its content. Product warranties, support commitments and liability limits, if any, are set out in the applicable agreement or licence.</p>
        <p>Nothing in this disclaimer excludes rights or responsibilities that cannot lawfully be excluded, or limits mandatory consumer protections.</p>

        <h2>Privacy and updates</h2>
        <p>Our <Link to="/privacy">privacy and cookie policy</Link> explains how this site handles enquiries, assistant questions, visit statistics and browser storage. Please do not send credentials, confidential shipment records or sensitive personal information through a public enquiry or assistant.</p>
        <p>We may update this disclaimer as our offerings change. For clarification or the terms applicable to a proposed engagement, contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </section>
    </SubPage>
  );
}