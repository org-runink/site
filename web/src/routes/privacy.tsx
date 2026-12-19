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
      { property: "og:description", content: "How RUNINK handles your data and cookies on runink.org." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://runink.org/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Legal</p>
        <h1>Privacy and cookie policy</h1>
        <p className="sub-lead">What RUNINK collects on runink.org, why, and the choices you have.</p>
      </section>
      <section className="sub-section legal-text">
        <h2>Who we are</h2>
        <p>This site is operated by {privacyPolicy.companyName}, trading as RUNINK, a Canadian corporation (number {privacyPolicy.corporationNumber}). Our registered office is {privacyPolicy.registeredOffice}.</p>
        <p>You can verify our company details in the <a href={privacyPolicy.registryUrl} target="_blank" rel="noopener noreferrer">Corporations Canada registry</a>. For any privacy question or request, write to {mail}.</p>

        <h2>Demo and contact requests</h2>
        <p>When you send the <Link to="/contact" search={{}}>contact form</Link>, we store your first and last name, company, job title, business email, optional phone number, the product and request type you chose, and your message. We use them only to answer you. They cannot be read through the site.</p>
        <p>Our retention policy for initial demo enquiry records is a maximum of {privacyPolicy.demoRetentionDays} days from submission. We keep only the information needed to respond, not for an ongoing marketing list. Please do not include shipment records, credentials or other sensitive information in your enquiry.</p>

        <h2>Product assistants</h2>
        <p>The FACE, TIDDE and Libraries assistants send the questions you type to an AI model provider to generate the answer. Conversations are kept only in your open browser tab and disappear when you reload. Please don't type personal or confidential information.</p>

        <h2>Visit statistics</h2>
        <p>Our hosting provider records how the site is used: pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked. This uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify you. Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>Where we ask first, we record clicks and other actions only after you accept. Elsewhere, we record them until you say no. If your browser sends a Global Privacy Control signal, we never record them. We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited, time on page, page speed and errors.</p>

        <h2>Cookies and storage</h2>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
        <p>Your consent choices are saved in your browser. Your choice is saved for 6 months after you reject and 12 months after you accept. Fonts are loaded from Google Fonts, which receives your browser's request.</p>
        <p><button type="button" className="btn-ghost" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>Change cookie settings</button></p>

        <h2>Our apps</h2>
        <p>Each Runink app has its own privacy policy: <Link to="/luna-privacy">Luna</Link>, <Link to="/face-privacy">FACE</Link>, <Link to="/pulse-privacy">PULSE</Link> and <Link to="/tidde-privacy">Runink TIDDE</Link>. To ask for an account to be deleted, see <Link to="/account-deletion">Delete your account</Link>.</p>

        <h2>Your rights</h2>
        <p>You can ask to access, correct or delete the data you sent us, or object to its use, by writing to {mail}.</p>
      </section>
    </SubPage>
  );
}
