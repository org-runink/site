# The Runink content standard

`DESIGN.md` says what a page should look like. This says what it may say.

It is the document to read before writing a page, and the document to check a page
against before merging it. It was derived from the whitepapers, the industry pages and
the homepage rewritten in early September 2026, from the Christine Forget customer-pitch
audit of 20 July 2026, and from a sweep of all 1113 rendered pages on 8 September 2026.

Thirteen rules. Rules 1, 2, 3 and 6 are the ones that get broken.

**Where this applies, since 30 December 2026.** The site is `web/` — TanStack Start,
prerendered to static files. The Hugo site these rules were written against, and every
automated gate named in them, has been deleted. The rules are unchanged and still govern
every page: they are about what a page may say, which does not depend on what renders it.
What is gone is the enforcement. Each rule below now says plainly whether a tool still
checks it, and today **none does** — see \`The check, end to end\`.

---

## 1. No invented figures

No ROI figures, percentages, currency amounts, payback periods, multiples, customer
counts, named customers, testimonials, accuracy rates, latency claims or implied
deployments.

Runink has **no citable results**, and its previously published numbers are disavowed —
the partner who was handed them asked for verification before use. Those figures were
struck from the homepage (`$42,000`, `$32,000`, `$18,200`, `90%`, `40%`) and from sixteen
use-case pages (99.4% SLA accuracy, "under 2 seconds", 40% more freight spend, 12% fuel,
3.4% YoY). None of them may come back, in any language.

**Replace a number with a method, never with a vaguer number.** Name the measure in the
reader's own vocabulary, tell them where in their own systems to find their current
figure and over what period, and say which way it should move and by what mechanism.
"Typically cuts this by about a third" is a fabrication. So is "significantly reduces",
"dramatically", "up to", and "maximize ROI" — a vague quantifier is an invented figure
with the digits filed off.

Allowed, and not to be flagged:

- Real published prices. Saying what a plan costs is not claiming a result.
- Neutral domain facts carrying no performance claim: a bill of lading has three
  functions; Incoterms exist; GDPR Article 17 is numbered 17.
- Numbers that belong to a named external standard, described as that standard's own
  definition — Six Sigma's 3.4 defects per million, ISO 27001, SOC 2.
- Counts of the site's own structure: "five industries".

## 2. Never state what the product lacks

Never write what a product is missing, does not do, cannot handle, or plans to add. If
something is not there, describe what **is** there and stop. A generated whitepaper once
shipped a "Known Gaps" chapter, which is an attacker's checklist handed to prospects.

A statement about a **document's method** — "this paper puts no number here" — is fine
and is part of this standard. A statement about a **product's gaps** is not.

Verify, do not assume:

```
cd ~/Documents/org-runink/pulse/grpc && go run ./internal/openbias/cmd/disclosurecheck FILE...
```

Run it on **both** the markdown source and the rendered HTML. Neither alone is complete,
and this was measured rather than assumed: the guard's heading scan only fires on
heading-shaped lines, so it catches `## Known Gaps` in the source and is inert against
the `<h2>` the renderer produces from it; the phrase scan fires on both, but only the
rendered file contains the prose that layout, metadata and shared components add.

Expect false positives and read them before acting. On the current corpus the guard
blocks eight source files and four rendered pages, and every one of them is clean. Its
custody-of-goods and PII-masking phrases fire on logistics posts describing the
customer's problem, and its "future plans" heading list fires on posts about the
customer's own transformation roadmap. The rule is about **our** gaps, and the tool
cannot tell whose gap it is reading. Read the hit, then decide.

This standard is written to pass the guard, and a change to it should keep passing:

```
cd ~/Documents/org-runink/pulse/grpc && go run ./internal/openbias/cmd/disclosurecheck <repo>/CONTENT.md
```

## 3. Plain language, measured

The test: **could a non-technical buyer restate this sentence in their own words?**

Gloss any necessary specialist term at first use, then use it normally. Do not delete
vocabulary a buyer uses daily — demurrage, subrogation, accrual, interconnect — gloss it.
Do delete vocabulary that names an implementation: knowledge graph, control plane,
orchestration, tenant, compute-as-a-noun, air-gapped, corpus, data pipeline, semantic
layer.

Banned outright: leading, revolutionary, seamless, cutting-edge, unlock, empower,
game-changing, best-in-class, world-class, next-generation, transformative, robust,
leverage, synergy, holistic, turnkey, scalable, paradigm.

Flesch reading ease is the check, and the site carries its own meter:

**The meter is back**, as `web/scripts/check-readability.mjs`, and runs as the last step of
`npm run build`. It reads `dist/client`, strips the chrome for the same reason the Hugo tool
did, and splits on block boundaries before scoring — joining a card grid into one string
scores "15 yrs Critical Infra Regulated Banking" as a sentence, which is a measurement being
invalid rather than copy being bad. Blocks under eight words are labels and are not scored.
The banned-word check reads everything, labels and headings included, because a banned word
in a heading still ships.

Calibration against the present tool, measured 1 January 2027 against `web/`: `/pricing/`
79.4, `/products/pulse/` 75.4, `/products/face/` 70.7, `/libraries/` 50.9, `/products/runi/`
49.6, `/team/` 45.5, `/legal/` 39.4 and waived. The Hugo-era anchors below are kept because
they say what a score means, but they were produced by a different tool against a site that
no longer exists and should not be compared with the numbers above.

Calibration, so the numbers can be trusted. Measured 8 September 2026 against `main`:

| reference page | score | what it means |
| --- | --- | --- |
| `/pricing/`, before its rewrite | 25.2 | has never had the pass |
| the four whitepapers | 51.8 – 59.2 | has had the pass |
| the five industry pages | 60.3 – 67.5 | has had the pass |
| the homepage | 70.5 | the best page on the site |

**45 is the floor** for English body copy. Anything below it has not had the pass. The
earlier working figure of 47 for the industry pages does not reproduce against this tool
and should not be quoted; the three anchors above are what the tool actually returns, and
if a change to `readability.go` moves them, the change is wrong.

The other languages are not scored — Flesch is calibrated on English and returns
nonsense elsewhere. Translations are governed by rules 1, 2 and 12 instead.

**What the gate holds, and what it does not.** The floor became a build gate on
12 September 2026; until then this section described a check that nothing ran. It gates 86
of the 200 pages carrying enough body copy to score, and the worst of those is
`/blog/procurement-spend-analytics-visibility/` at 49.3 — so a page has 4.3 points to fall
before it breaks the build. `-exclude` does not lower the floor: every page is still
measured and still printed with its score, and every ungated row is marked `~`, so what is
not enforced is visible in the run rather than hidden inside a flag. Two groups sit
behind that flag, for two quite different reasons:

- `/tags/`, `/categories/` — **the measurement is invalid here, not failing.** These are
  generated listings whose sentences are link titles terminated by `</li>`, so the score
  measures title vocabulary and nothing anybody reads as an argument. `/tags/` scores 19.3
  and always will, however well the site is written. They are `noindex` and are in no
  sitemap.
- `/es/`, `/fr/`, `/pt/` — the paragraph above already says these are not scored. The tool
  had been scoring them anyway, against the rule it implements.
`/license/` and `/privacy/` used to be a third group, a waiver of real debt (21.4 and
26.5). Both were rewritten (54.2 and 63.9) and removed from the list; that is the only way
a waiver here ends. Do not add a page to it without an argument of the same kind.

**The banned-word list is enforced**: a page carrying a banned word fails the build, waived
pages included — a waiver covers only the Flesch floor.

One exception is recorded in the tool rather than here, with the phrases spelled out:
"unlock" is also the ordinary verb for what you do to an encrypted disk, and "unlock it with
your own key" is the plainest way to say it — which is what this rule is for. The literal
sense is allowed by naming the exact phrases, so "unlock the value of your data" still
fails. The implementation-vocabulary list is reported, not fatal: on a page about an
open-source library some of those words are the subject rather than varnish.

**Waived today:** `/legal/` at 39.4. That is real debt, not an invalid measurement — the way
it ends is a rewrite, as it did for `/license/` and `/privacy/`. It is waived rather than
rewritten because changing the wording of terms changes what they oblige, and that is not a
lint's call.

## 4. If it needs a caveat, it does not go on the site

**Changed 11 September 2026.** This rule used to require the opposite, and the history
matters because the reasoning is easy to get backwards.

The whitepapers carried footing marks — `runs`, `drawn`, `hypothetical`, `not measured`,
`first-party`, `self-declared` — one per section, so a reader could see which claims were
built and which were imagined. They were introduced after an audit found fabricated
material on this site, and they did their job: they made the speculation visible.

They are gone now, and **not because the honesty requirement relaxed.** The owner's
instruction: *"We do not sell lies, but no need to point out studies and analysis over our
assumptions."* A marked assumption is still an assumption taking up a page a buyer is
reading. The apparatus was treating the symptom.

So the rule inverts. Do not label the footing of a claim — **do not publish a claim whose
footing needs labelling.**

- If a passage would need `hypothetical`, delete it. An invented worked example is not
  evidence, and unlabelled it reads as a case study. If the mechanism inside it is worth
  explaining, explain the mechanism in plain prose and drop the scenario.
- If a passage would need `not measured`, remove the number. Say where the reader measures
  it in their own systems instead (rule 1).
- If a passage would need `self-declared` or `first-party`, keep the substance and carry
  the footing in ordinary sentences: "we have not been audited against X; here is what we
  do", "in our own use". That is not hedging — it is the fact, and a sentence states it
  better than a badge.
- Anything that would have been marked `runs` or `drawn` needs no mark at all. State it
  plainly. Hedging something that genuinely works is its own kind of dishonesty and is
  part of why the papers stopped holding a reader.

The test is unchanged and is the only one that matters: **could you defend this sentence
from the code?** If not, it does not ship — with or without a label.

## 5. Qualify, do not educate

From the audit: *"draw potential customers into your qualification process, not try to
give them all the information upfront."*

Entry pages — home, industries, use cases — are short funnels. Depth lives in the
whitepapers behind a link. Name **who owns the problem** by job title: QA, Operations,
IT, Compliance, Supply Chain, Finance.

## 6. It must print

From the audit: the material is *"a pain for customers to print."* Executives print
things and carry them into meetings.

Every customer-facing page needs print rules:

- ink on white — the site is dark-mode-first, and a dark page prints as a black sheet;
- no fixed-position chrome, which otherwise reprints on every sheet. The site-wide
  layout wraps the header in `<div class="fixed top-0 left-0 right-0 z-50">`, so a print
  rule has to unset it;
- nothing clipped by `overflow`, `max-height` or a column that does not reflow;
- **colour is never the only channel.** Most printing is monochrome, so a status pill
  that differs from its neighbour only in background colour carries nothing on paper.
  Gradient text set with `background-clip: text` can print as nothing at all;
- links that matter keep their destination — print the URL after the anchor, or the
  reader is holding a page of underlined words.

Verify by generating a PDF and looking at the sheets. Reading the CSS is not verifying.

## 7. Self-hosted, always

No external request from a customer-facing page: no font CDN, no remote asset, no
third-party script beyond the site-wide consent-gated analytics. A company arguing that
material should not be sent to third parties cannot fetch its typeface from one.

Fonts are vendored under `web/public/fonts` and loaded from there, never from Google.

Trap: a bundler emits only an asset something asks for. Four of six whitepaper fonts 404'd
in production because the template fetched the two it preloaded and no others. Prove
emission — list `web/dist/client` after a build — do not assume it.

## 8. Links must resolve, and to one hostname

A fragment pointing at nothing is invisible: the link is well-formed, the page returns
200, and only the `#name` is wrong. Four of seven header links were dead this way for
weeks. `linkcheck.go` used to gate both halves — a path not in the tree, and a fragment
naming an id the target does not render. **It was Hugo-era tooling and has been deleted.**

Nothing checks links now. This is the rule most worth re-tooling first: a nav change once
pointed 136 rendered links at three pages that were never built, passed every step in the
workflow, and was caught only because somebody ran the checker by hand. In `web/` the
equivalent failure is a `<Link to>` naming a route that does not exist, which TanStack
Router types catch at build time for typed routes — so `npx tsc --noEmit` is the nearest
thing to a link gate the site now has. Fragments and external links are unchecked.

One hostname: **`runink.org`**. Not `runink.com`, which is not ours, and not
`www.runink.org`, which has no DNS record — a canonical URL or a JSON-LD `url` pointing
at either sends a crawler nowhere. `linkcheck.go` never leaves the site, so it cannot see
this; grep for it.

## 9. Nothing publishes by accident

Anything with a route renders, enters the sitemap, and gets crawled — whether or
not a human can find it. There is no "unlisted".

- A page with **no inbound link is still published.** `/company/` has none, and has been
  serving a stale mission statement to anyone who arrives from search.
- **A test fixture stops being one the moment it has a route.** Eight files whose entire
  purpose was to feed `javascript:alert(1)` to a template rendered as public pages.
- **Strings in shared data are body copy.** A call-to-action string in `web/src/data/`
  prints as visible prose at the foot of every page that uses it, so it is subject to
  rules 1 and 3 exactly as a paragraph would be.

Before merging a page, answer: what links to it, and what is it for? If neither answer is
good, it belongs in a test, not in `web/src/routes/`.

## 10. Never publish the mechanics of how the site treats the reader

Do not tell a visitor that the page is watching them. `/igo-demo/` currently tells
prospects, in body copy, that it infers their persona from their referral source and
keeps that judgement in `localStorage`. Whether or not the code does it, saying it is a
trust cost with no offsetting benefit, and it is the first thing a security-minded buyer
will quote back.

The same applies to internal QA instructions, staging URLs, branch names, ticket numbers
and reviewer notes. If it exists to help us build the page, it does not ship with it.

## 11. Attribute or do not sign

A page that carries an author must name a person. "Lead Data & Cloud Architect" is a job
title standing in for a byline, and a credential list with nobody attached reads as an
attempt to borrow authority without staking any. Either name the author, or drop the
byline and let the company own the page.

Third-party names — AWS, Google Cloud, Gartner, MIT — may appear as **cited sources**,
linked to the thing being cited. They may never be arranged so as to imply a
relationship, endorsement or customer that does not exist.

## 12. Translations are pages, not copies

`es/`, `fr/` and `pt/` are separate files that drift. A figure struck from the English
page survives in the Portuguese one until somebody strikes it there too, and the
Portuguese one is what a Portuguese buyer reads.

Every rule here applies per language. When a fix lands in English, either it lands in
every translation in the same change, or the translation is withdrawn until it does.
Rules 1 and 2 in particular have no language exemption — the same claim in Spanish is the
same claim.

## 13. Verify against output, never the exit code

- A green build is not a built page. Confirm the route count and open the page.
- "Merged" is a claim about a pull request, not about `main`. Check
  `git log origin/main..origin/<branch>` before believing it, and check
  `git rev-list --count HEAD..origin/main` before auditing a checkout — an audit of a
  branch eleven commits behind measures history.
- **`main` is not production.** The two diverge in both directions: a fix can be merged
  and not yet deployed, and a page can render locally and 404 in production. Say which
  one you measured. Production is whatever is on `origin/gh-pages`; this repository no
  longer publishes it.
- Look at the rendered page. A CSS specificity collision made a live CTA button render as
  a blank rectangle, and no automated check saw it.

---

## The check, end to end

```
cd web

npx tsc --noEmit -p tsconfig.json   # the nearest thing to a link gate: typed routes
npm test                            # the unit suite
npx eslint src
npm run build                       # prerenders every route; confirm the count
npm run preview                     # then read the pages with your own eyes
```

**Every content gate this document used to list has been deleted.** They were part of the
Hugo site, removed on 30 December 2026: `readability.go` (rule 3), `linkcheck.go`
(rule 8), `scripts/check-content-doctrine.mjs`, `check-rendered-output.mjs`,
`check-nav-distinct.mjs`, `check-orphan-pages.mjs` (rule 9),
`check-content-template-syntax.mjs`, `gen-contrast-proof.mjs`, `check-design-doc.mjs`,
the four token checks, `check-dead-states.mjs`, and
`packages/runink-ui/scripts/check-contrast.mjs` and `check-usage.mjs`.
`check-whitepaper-mirrors.sh` went with them, and so did the whitepapers it compared.

Three of them have since been rebuilt against `web/`, in `web/scripts/check-links.mjs`, which
runs as the last step of `npm run build` and fails it: **links and fragments** (rule 8),
**orphan pages** (rule 9, reported rather than fatal) and **one hostname** (rule 4, which was
never tooled even under Hugo). It reads `dist/client`, so it sees what a reader's browser is
given rather than what a route file says, and it also checks that every asset the HTML
references exists in the build -- the check that would have caught docs.runink.org serving a
404 stylesheet on every page for a day.

So **nine of the thirteen rules are read for, four are tooled** — all four that earned their
place are now back. That is a real loss and worth
stating rather than discovering: this document exists because unenforced rules were how a
nav pointing at three non-existent pages, four dead header fragments, and four drifted
whitepaper covers all got to within one hand-run command of shipping.

These were the ones that earned their place, in the order they caught things. The first,
third and fourth are `check-links.mjs`; the second is `check-readability.mjs`:

1. ~~**Links and fragments** (rule 8)~~ — done, against `dist/client` after `npm run build`.
2. ~~**Plain language and banned words** (rule 3)~~ — done; 45 Flesch on English body copy,
   chrome stripped, banned words fatal everywhere.
3. ~~**Orphan pages** (rule 9)~~ — done; a page with no inbound link is named, not fatal,
   because a page can legitimately be reached only from outside the site.
4. ~~**One hostname**~~ — done; `runink.org`, never `runink.com` or `www.runink.org`.

Rules 1, 2, 4, 5, 6, 10, 11 and 12 never had a tool and still do not. They are read for.

Rule 13 is the one that says why the list matters: none of these looks at a page. A CSS
specificity collision rendered a live CTA as a blank rectangle with every check green.
