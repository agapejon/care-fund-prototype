# 05 — Competitive Analysis

**Status:** v0.1, written alongside the prototypes. Inputs for direction selection (see `../design-thinking/04-evaluation-rubric.md`).

## Purpose

Ground the three prototype directions (`direction-a-warm-storytelling`, `direction-b-data-led-impact`, `direction-c-marketplace`) in observed competitor patterns. Identify stealable patterns mapped to the evaluation rubric, identify anti-patterns to disqualify before they leak into a prototype, and surface where The Care Fund's UVP has actual whitespace vs. incumbents.

This is a reference document, not a build spec. It feeds the rubric scoring session, the v1 platform-spec revision, and the brand work that follows direction selection.

## Method and caveats

Research conducted via WebSearch across platform homepages, transparency/help/methodology pages, third-party reviews (2025–2026), and press coverage. **WebFetch was not used** — we did not pull live DOMs, hero copy, or trigger STK pushes ourselves. Visual-language and IA observations are therefore directionally true rather than pixel-accurate, and the M-Pesa flow descriptions are based on platform documentation rather than a successful local transaction. Where a claim is reconstructed rather than verified, the underlying agent flagged it.

Competitive set was narrowed to three groups:

- **Personal-cause / peer crowdfunding** — GoFundMe, JustGiving, Chuffed
- **Curated / portfolio / effective-giving** — GlobalGiving, GiveDirectly, GiveWell, Charity Navigator
- **Kenyan / African local** — M-Changa, OneKitty, Thundafund, with Pesalink / Lipisha / GiveRadar as adjacent rails

Nonprofit-SaaS platforms (Classy, Donorbox, Givebutter, CauseVox) and equity/rewards platforms (Kickstarter, Indiegogo, Republic) were deliberately excluded — they are not where Amani or Eleanor decide to give.

Verified dead or vapor (do not re-investigate): **PesaZetu** (deadpooled), **Hisa Africa** (acquired by Risevest; was a stock-trading app, never a crowdfunder), **JengaFund / Endaste / Fezah** (no verifiable 2026 presence as Kenyan crowdfunding platforms), **Pamoja** (the only real-footprint "Pamoja Kenya" is a Dutch-registered WASH NGO, not a platform).

---

## Competitive landscape map

Positioning across two axes that matter for this product:

```
                     INSTITUTIONAL ────────────────────►
                     │
                     │   GiveWell         GiveDirectly
                     │   Charity Nav         •
                     │      •
                     │                    GlobalGiving
                     │                       •
       CURATED       │                                                    ◄── The Care Fund
                     │                                                        target position
                     │                       Chuffed
       ──────────────┼─────────────────•─────────────────────────────────
                     │
       OPEN          │                                  JustGiving
                     │                                     •
                     │                                                M-Changa
                     │                                                  •
                     │                                                          OneKitty
                     │                                          GoFundMe          •
                     │                                              •
                     │
                     RETAIL ─────────────────────────────────────────►
```

Read: **The Care Fund's target whitespace is the top-left quadrant** — curated, with two audience doors. M-Changa owns the bottom-right (open+retail Kenya). GiveDirectly owns the top-right (institutional, single-implementer Kenya). No incumbent owns curated+Kenya-rooted+two-audience. That is the wedge.

---

## Reference cards

Compact summaries per platform. Full deep-dives are in the source agent transcripts. The table on each card maps to the evaluation rubric where useful.

### Personal-cause (the retail reference set)

#### GoFundMe — the category-defining individual fundraiser

- **Visual:** Full-bleed beneficiary photography of a specific individual. Single saturated green CTA (#00B964-range), near-white chrome, generous whitespace, geometric sans (Mont / Gilroy stack). Low density. Mobile-first proportions on every viewport.
- **IA:** Hero → "How GoFundMe works" 3-step → category tiles (Medical, Memorial, Emergency, Nonprofit, Education) → featured carousel → Giving Guarantee band → press logos / cumulative-raised stat → region picker.
- **Campaign page:** Hero (image/video + totalizer + green Donate) → story → impact tiles ("$X buys Y") → activity (donations + comments interleaved) → updates → organizer/beneficiary card → comments → share row. **Sticky donate button** pinned to viewport throughout scroll.
- **Donate flow:** ~3 screens, account-optional. Amount + tip slider (default 11–15%, recently dialed back from 17% after press scandals) → card details → name+email+optional comment → confirm. Apple/Google Pay, PayPal, Venmo (US).
- **Trust:** Giving Guarantee (money-back protection 1y after donation if misused), ID verification on recipients, ML risk scoring, 120-day rule (unclaimed funds refunded or redirected). Social proof = live-updating donor list, comments, verified-organizer badge.
- **Fee:** $0 platform for personal. 2.9% + $0.30 processing for individuals; 2.2% + $0.30 for verified charities. 5% on recurring. Optional donor tip (the operating revenue).
- **Wedge:** Default-on, account-optional, individual-emergency fundraiser with money-back guarantee and the category's largest social graph.

#### JustGiving (Blackbaud) — the charity-first UK rails

- **Visual:** Magenta/violet (~#AD29B6) on totalizer + "Give Now" + wordmark. Photography is event/activity (runners, costumed fundraisers) more than victim-portrait. Friendly humanist sans. Higher chrome density than GoFundMe; more secondary nav. July 2025 redesign: "simpler, cleaner" account splits + larger charity-page cover images.
- **IA:** Dual-mode browse — search a registered charity OR browse crowdfunding pages. Hero with dual CTA + charity-search field. Featured campaigns, "Fundraising Heroes" social-proof strip (named individuals with badges), charity discovery tiles, fitness-integration callouts (Strava/Fitbit).
- **Donate flow:** ~4 screens, account optional. Amount → log-in-or-guest → Gift Aid (UK address + email; **cannot be claimed retrospectively on guest checkouts** — a notable friction) → payment (card, PayPal, Apple/Google Pay, Pay-with-Bank-Transfer) → confirm. Five-currency picker.
- **Trust:** Every recipient is a registered charity onboarded via Blackbaud KYC. AML/PEP checks on fundraisers before funds release. PCI-DSS + GDPR + MFA via Blackbaud-ID.
- **Distinctive:** **"Scan to donate" QR poster** + 15+ share surfaces including mobile wallet, email, social. **0%-fee Giving Checkout** as a separate embeddable product. Fundraiser-as-hero framing (running a marathon *for* a charity) sidesteps GoFundMe's victim-spectacle problem.
- **Fee:** 0% platform. 1.9% + 30p UK / 2.9% + 30p other currencies. 5% Gift Aid agent fee. Giving Checkout 0% end-to-end. Optional donor tip.
- **Wedge:** Charity-first, event-and-Gift-Aid-native UK rails with Blackbaud-grade compliance; fundraiser-as-hero, not victim.

#### Chuffed — curated social-cause crowdfunding

- **Visual:** Coral/red + teal, hand-drawn marks, bold sans display. Photography is community/movement, not individual victims. Magazine-editorial homepage with curated campaigns rather than algorithmic trending.
- **IA:** Categories explicitly include First Nations, Refugees, LGBTIQ, Politics, Women & Girls — value-loaded taxonomy. "50,000+ organizers, 2.5M+ supporters, $275M+ raised" as headline social proof.
- **Campaign page:** Banner + target/counter → pitch box with donate buttons → story (300–500 words recommended) → **Perks/Rewards** column (Kickstarter inheritance, optional) → tabs for Supporters and Comments. Optional sections via "Add Section": Our Impact, Rewards, FAQs, Team.
- **Donate flow:** ~3 screens. Amount → **optional contribution to Chuffed** (the named tip, not a slider) → name + display-toggle → payment. **Anonymity is a donor right** (toggle to hide from public Supporters list).
- **Trust:** Curation itself. Chuffed reviews each campaign before publishing against social-cause categories. Lighter KYC than JustGiving; no "Guarantee" marketing à la GoFundMe.
- **Fee model (the innovation):** Two explicit options. (a) **"Keep 100%"** — 0% platform, donors are explicitly asked to add a contribution to Chuffed at checkout; payment processor ~2–3% still applies. (b) **Flat 4.9% + GST/VAT** + ~2–3% card. Campaigner picks.
- **Wedge:** Curated, values-vetted social-impact crowdfunding where the donor-pays-platform model is explicit and ethical — Kickstarter's perks for movement work.

### Curated / portfolio (the institutional reference set)

#### GlobalGiving — vetted long-tail marketplace

- **Visual:** Approachable orange-red + navy + teal accents. Mid-warmth, photography-heavy (full-bleed project participants, mid-activity). Humanist sans, comfortable density. Rhetoric: **warmth + abundance** ("thousands of vetted causes, pick yours").
- **IA:** *Donate · Fundraise · Companies · Nonprofits · About*. Homepage: emotive hero + featured project → "Explore Projects" theme tiles (Featured/Newest/Nearly Funded/Child Protection/...) → "How It Works" (Vet → List → Fund) → corporate partner logos → testimonials. Project pages: hero, "Project Leader" attribution, problem/solution/impact accordion, **donation-tier ladder ("$25 buys X")**, quarterly project reports feed, photo gallery, vetting-status sidebar.
- **Vetting (publicly explicit):** Two-stage. Entry via **Accelerator** — self-paced training, IRS letter / 990 / financials (or GuideStar), third-party reference letter, then must raise **$5K from 40 unique donors** in 3 weeks to graduate to **Vetted Partner** status. Renews every 2 years. Public tier ladder: **Partner → Leader (18 pts) → Superstar (36 pts)** via GG Rewards. Superstar earns homepage features, newsletter to 120K+ donors, corporate-grant referrals.
- **M&E surface:** Narrative-led. Partners required to post project reports every 3 months; reports emailed to every donor. Partner handbook explicitly discourages "pity images." **No third-party verification of outcomes** — credibility from frequency, photo continuity, and vetting badge.
- **Donor sophistication:** One-time + monthly card/PayPal/Apple Pay, **DAF Direct widget embedded on project pages**, UK Gift Aid via UK entity, GBP/EUR/CAF cheques, corporate match (Disney, Nike, Microsoft), crypto via The Giving Block.
- **Wedge:** Two-sided marketplace — onboards Global South NGOs, surfaces them to retail donors. Breadth + minimum-vetting standard, not effectiveness ranking.
- **Eleanor walkthrough:** No "Institutional" door. Self-serve UI is built for $25–$500 retail. Eleanor routes through *Companies* + bespoke fund discussion. Real institutional flow is high-touch, not self-serve.

#### GiveDirectly — radical simplicity, dignity-first

- **Visual:** Post-2023 Brooklyn Digital Foundry redesign. Vivid green/yellow-green + deep navy, very large display sans, generous whitespace. Photography is **eye-level, named, consented, aspirational** — recipients holding phones at the M-Pesa moment, standing in front of homes they built. Low density on marketing pages; **very high density on research/financials pages**. The "no-frills aesthetic" is itself the brand argument.
- **IA:** *Our Work · Research · Recipients · About · Donate*. Homepage: hero with real recipient photo + one-line claim ("Send money directly to people in poverty") → **"Cash works" — three RCT outcome stats in big numerals** → country tiles (Kenya, Uganda, Malawi, Mozambique, Rwanda, US, refugee response) → **GDLive newsfeed teaser** (real-time recipient quotes) → funders/partners logo wall (Good Ventures, Blue Meridian, Canva) → public performance dashboard preview.
- **Vetting:** Single-implementer — no partner application. Credibility = GiveWell top-rated history + 5+ independent RCTs (IPA, J-PAL, Haushofer-Shapiro) + public financials.
- **M&E surface (best-in-class):** Three layers — (1) **GDLive** real-time newsfeed of named recipients with photos + own-words quotes, consented and translated; (2) **public performance dashboard** mirroring internal field metrics (enrollment, overhead ratio, audit results, satisfaction); (3) academic RCT library. Late 2025 GiveWell re-analysis: GiveDirectly 3–4× more cost-effective than previously estimated.
- **Donor sophistication:** One-time, monthly, **dedicated `/donor-advised-funds` landing page** with DAF Direct widget + EIN, crypto (multi-chain via Giving Block), stock, wire, UK Gift Aid, employer match. Major-gift flow via named Partnerships Manager.
- **Wedge:** Cash, evidence, dignity. Explicitly anti-paternalist — every other platform assumes Western donors know what poor households need; GiveDirectly's thesis is that they don't.
- **Eleanor walkthrough:** **Gold standard in the category.** Hero conveys seriousness, three RCT numbers, click *Research* → academic papers, *Funders & Partners* → recognized names, *Donor-Advised Funds* → EIN + DAF Direct + Partnerships contact. Can write a credible $1M DAF check in one session.

#### GiveWell — academic working paper, with a donate button

- **Visual:** Deliberately under-designed. Black serif headlines on white, sans body, institutional blue for links. Almost no photography on home/research. Very high text density: paragraphs of analysis, footnotes, spreadsheets linked inline. **The non-design is itself the positioning argument.**
- **IA:** *Top Charities · Research · How We Work · Impact · About · Donate*. Homepage: plain-text hero → Top Charities list (currently Malaria Consortium, Helen Keller, New Incentives, AMF) → Our Funds (Top Charities Fund, All Grants Fund) → recent blog/research. Charity pages: long-form research write-ups — program description → evidence base → cost-effectiveness model (Excel/Sheets linked) → room for more funding → key uncertainties → bottom line.
- **Vetting (most rigorous in category):** Shallow program reviews → deep funding-opportunity investigation → **cost-effectiveness modeling vs. benchmark (currently 6× GiveDirectly cash transfers, updated Nov 2025)** → site visits + staff conversations → public write-up. Evaluates *funding opportunities*, not whole organizations.
- **M&E surface:** Document-driven, not dashboard-driven. Annual *Metrics and Impact* posts (2024: $397M directed, 76% to Top Charities). Linked cost-effectiveness spreadsheets anyone can replicate.
- **Donor sophistication:** Heavily DAF-oriented — dedicated `/about/donate/daf` with DAF Direct. Stock, crypto, wire, cheque, UK Gift Aid via Effective Ventures UK. Recurring monthly supported but the platform psychologically pulls toward large one-time annual gifts after reading the research.
- **Wedge:** Research institution that happens to have a donate button. Radical narrowness — recommends almost nobody. Differentiates from Charity Navigator by evaluating *programs* not *organizations*.

#### Charity Navigator — independent third-party rater

- **Visual:** Utility-first teal-and-navy. Roboto/Open Sans pairing. Photography sparse on category pages, **absent from rating pages** (tables, score bars, beacon icons). Calm authority, plain language, data-forward.
- **IA:** *Search/Discover · Best Charities · Donor Basics · About*. Homepage search bar hero + cause-area chips → "Best Charities" curated lists → Discover Charities cards → editorial blog. Charity pages: hero with **Encompass star rating (0–4) + score (0–100%)**, four **beacon scores** (Accountability & Finance, Impact & Measurement, Leadership & Planning, Culture & Compensation), expandable metric tables, financial pie charts, leadership, Giving Basket CTA.
- **Vetting (inverted):** Charities don't apply — Charity Navigator rates the universe of US 501(c)(3)s with sufficient public data from the outside. ~45–50 metrics aggregated into 0–100% + 0–4 stars. Methodology guide updated March 2026.
- **M&E:** **Impact & Measurement beacon is the weakest** — most charities marked "not currently eligible." Where present: cost-per-unit-of-output. Updates ~annually as 990s come in.
- **Donor flow:** **Giving Basket** (powered by Give Lively) — multi-charity checkout, card + DAF (Fidelity Charitable, Schwab, Greater Horizons), employer-match education in Donor Basics hub.
- **Wedge:** Independent rater. Doesn't take money from rated charities; doesn't recommend; just scores.
- **Eleanor walkthrough:** A **verification stop, not a primary destination**. Eleanor checks the rating before transacting elsewhere.

### Kenyan / African local (the Amani-context reference set)

#### M-Changa — Kenyan category leader

- **Status:** Active and dominant. Founded 2011 (Kyai Mullei, David Mark). 56,600+ fundraisers, 1.2M+ contributors cumulative. Partnered with GlobalGiving since 2018 for KES → international NGO routing.
- **Visual:** Green-on-white + warm accent — the same green/orange semiotic system as Safaricom/M-PESA. Reads as "official mobile money" to a Kenyan. Authentic mid-shot Kenyan photography, no Western-stock beneficiaries. Hero is functional: "Start a Fundraiser" CTA + category tiles. Mobile is the dominant context.
- **IA:** *Start a Fundraiser / Browse / How It Works / Fees / Success Stories / Login*. Categories: Medical, Funeral, Wedding, Education, Church, Business, Construction, Sports, Project, Disaster. **Separate `/online-fundraiser` and `/mobile-fundraiser` URLs** — IA literally splits between smartphone and USSD donors. English chrome, Swahili in copy (Harambee, Changa Na M-PESA). No formal Swahili UI toggle.
- **Donate flow — four parallel rails:**
  1. **STK Push from campaign page** — donor enters phone + amount → server invokes Safaricom Daraja STK Push → SIM toolkit PIN prompt → callback → thank-you. ~10–30 sec.
  2. **Manual Paybill ("Changa Na M-PESA")** — donor goes to M-PESA menu → Pay Bill → M-Changa business number → campaign ID as account reference → amount → PIN. Workhorse for USSD donors and for diaspora coaching relatives over the phone.
  3. **USSD `*483*57#`** — fundraiser-owner management.
  4. **Card / PayPal / Flutterwave** — diaspora rail. "Credit card payments constitute over half of all incoming payments" — diaspora over-indexes on value-per-transaction.
- **Trust signals (Kenyan-specific):** Published **30-point due-diligence** on every campaign. **Treasurer/co-signatory** setup for larger campaigns. Public donor list = peer-pressure social proof ("my cousin gave 5K, so this is real"). Battle-tested under Gen-Z protest scrutiny in 2024: Hanifa Adan's KES 31M relief fund was hosted on M-Changa and **publicly audited** — the audit report was released. Government-aligned voices accused some campaigns of "funding anarchy"; platform survived without freezing accounts.
- **Trust model is structurally different from GoFundMe:** GoFundMe leans on Stripe-grade chargeback recourse + Giving Guarantee. M-Changa leans on public donor lists + treasurer co-signatories + audit-ready statements + visible "people I know also gave." **M-PESA has no chargeback** — Kenyan donors rely on social verification, not financial recourse.
- **Recipient types:** Heavily individual-led harambee by volume (medical, funeral, wedding, school fees). NGOs and churches present but minority. Page chrome built for the harambee story — single beneficiary, single tragedy, single urgent ask. **Organizations are second-class citizens of the UI.**
- **Fees:** **4.25% withdrawal fee** + Safaricom paybill/airtel/equitel tariffs (donor-side). 250 free SMS per fundraiser, volume-tiered after. No success-fee — funds withdrawable as they arrive.

#### OneKitty — WhatsApp-native chama-and-kitty platform

- **Status:** Active, bootstrapped, growing. Multimedia University of Kenya student founder. Self-reported 10,000+ campaigns, 200,000+ users. ~1 order of magnitude smaller than M-Changa but optimized for groups, not individual harambees. Profiled by TechCabal April 2025.
- **IA:** Three verticals — *Kitty / Chama / Events*. The trifurcation is the strategic differentiator: competing for **group treasurer wallet share**, not retail harambee.
- **Donate flow + UX standout:** STK push + paybill. The standout is **WhatsApp chatbot integration** — once a kitty is created, contribution receipts stream into the WhatsApp group as messages, plus signed withdrawal notifications. Solves the chama-treasurer pain ("did Bob actually send the 2,000?") **inside the channel chamas already live in.** Multi-signatory withdrawal for chamas. Automated date-triggered disbursement.
- **Fees:** 2.5% standard / 2% chama / 5% events. **Undercuts M-Changa (4.25%) materially** and markets it aggressively.
- **Wedge:** Chama-first + WhatsApp-native. Merges the conversation and the ledger.

#### Thundafund — pan-African (mostly SA) rewards-based

- **Status:** Active. Cape Town origin, marketing pan-African presence (SA, Kenya, Gambia) but campaign volume is overwhelmingly South African.
- **Model:** Rewards-based ("presell rewards") + donation. Closer to Kickstarter than M-Changa. 5% for certified NGOs / 7% individuals, on successful funding.
- **Relevance to The Care Fund:** Tangential. Not where a Nairobi mid-income donor gives to a CBO.

#### Adjacent rails worth knowing

- **Pesalink (KBA/IPSL):** Inter-bank instant transfer. 41 banks, 6M+ accounts, settlement <45 sec, single-transaction limit KES 999,999. Now in **Paystack checkout** for Kenya. Critical for the bank-transfer fallback — a Pesalink push from any KCB/Equity/Co-op/NCBA mobile app lands instantly. Cross-border PAPSS reaches 160+ African banks.
- **Lipisha:** PSP wrapping M-Pesa paybill + Airtel Money + bank rails for businesses. Many smaller Kenyan donation/membership sites use Lipisha instead of building Daraja themselves. Build-vs-buy reference point (alongside IntaSend, Pesapal, Flutterwave, Kopo Kopo).
- **GiveRadar:** Discovery + integrity-score directory of 4,334 Kenyan NGOs sourced from NGO Board / PBO Authority data. **Already publishes a 0–100 integrity score** based on financial health, transparency, governance. **The Care Fund should integrate or replicate this as a first-class trust signal.** Not a competitor — a vetting upstream.
- **Chama/SACCO digital tools (Chamasoft, SmartChama, MyChama.app, ChamaPro, Stanbic Chama, M-PESA Chama Account):** Not direct donation competitors, but they compete for the same monthly KES allocation Amani might give to The Care Fund. SmartChama: 500+ chamas, KES 850M+ managed. The Care Fund's monthly recurring product is asking for the same wallet share as a chama contribution.

---

## Patterns to steal — by rubric criterion

The rubric in `04-evaluation-rubric.md` is the lens. For each criterion, the best-in-class competitor exemplar plus the reverse-engineered pattern.

### #1 — Five-second differentiation (HMW-12)

- **Best-in-class:** **GiveDirectly's hero.** Real named recipient + one-line claim + three RCT stats in big numerals + GDLive teaser streaming below. In five seconds you know it's about cash, it's about evidence, and it's about Kenya/East Africa.
- **Steal:** A hero that **states the model** ("Curated Kenyan CBOs, vetted by Weza, reported quarterly"), not the emotion. Numbers, not photography, in the first viewport for both audiences. Resist the GoFundMe instinct of leading with a beneficiary face.

### #2 — Persona-message resonance

- **Best-in-class (institutional):** **GiveWell's plain-text hero** is so unsentimental it functions as a filter — Amani would bounce; Eleanor would lean in.
- **Best-in-class (retail Kenya):** **M-Changa's "Changa Na M-PESA"** mental model — it reads as *the Kenyan way of giving*, not as a foreign import.
- **Steal:** Two literal landing experiences (`/for-kenyans`, `/for-funders` per the platform spec). Don't compromise tone. Amani's hero is Swahili-tinted and M-PESA-coded; Eleanor's hero is dashboard-coded and DAF-aware. The router lets each persona land somewhere built for them.

### #3 — Trust signal density (HMW-2, HMW-7)

- **Best-in-class (institutional):** **GiveDirectly's three-layer stack** — GDLive recipient newsfeed + public performance dashboard + academic RCT library. Layered, redundant, verifiable.
- **Best-in-class (retail Kenya):** **M-Changa's public donor wall + treasurer co-signatory + audited statement on demand** (Hanifa 31M was the proof point).
- **Steal:** For Amani's surface — visible donor wall as default (opt-out, not opt-in); Weza-vouches badge; KRA tax-exempt status; "X other Kenyans gave this month" peer-group counter; first-person CBO leader video. For Eleanor's surface — safeguarding last-audit date; M&E reporting cadence visible; downloadable audited financials and governance docs; theory-of-change diagram; portfolio graduation rate. Both stacks pull from the same Weza M&E pipeline (per platform spec §Reporting architecture).

### #4 — Partner dignity (HMW-11) — explicit disqualifier zone

- **Best-in-class:** **GiveDirectly's eye-level, named, consented recipient photography** + **GDLive's first-person, own-words newsfeed**. The recipient is the protagonist.
- **Anti-pattern:** GoFundMe's victim-portrait template; GlobalGiving's "$X buys Y mosquito nets" donation-tier ladder (positions Western donor as the agent purchasing outcomes, recipient as object purchased-for). Even when the program is excellent, the UI grammar is paternalistic.
- **Steal:** A "Partner Live" feed — quarterly partner-authored updates (translated, consented, own words, own photos). **Authorship matters: the partner posts, not the platform.** Avoid the "your $X buys Y" pattern entirely; price units as *contributions to the CBO's operating plan*, with the plan visible.

### #5 — Path-to-conversion friction (HMW-1, HMW-6)

- **Best-in-class (retail):** **M-Changa's STK push from campaign page** — ~3 taps to PIN entry. GoFundMe's account-optional 3-screen flow for cards.
- **Best-in-class (institutional):** **GiveDirectly's `/donor-advised-funds` page** — EIN, DAF Direct widget, named Partnerships contact, downloadable due-diligence pack in one click.
- **Steal:** Retail: hit ≤3 taps from hero to STK PIN prompt. M-Pesa must be the **default tab**, not an option. Manual paybill ("Paybill 891300, Account: AMANI") visible as fallback on every campaign page — non-negotiable in Kenya, used by donors who don't trust inline forms and by diaspora coaching relatives over the phone. Pesalink as bank fallback. Card last. Institutional: due-diligence pack downloadable in 1 click, DAF Direct widget on every portfolio page.

### #6 — Weza UVP visibility (HMW-13)

- **Best-in-class:** **GlobalGiving's GG Rewards public tier ladder (Partner / Leader / Superstar)** — capacity progression is a first-class element of the partner page.
- **Anti-pattern:** Burying capacity-building, M&E, safeguarding in an "About" page.
- **Steal:** A visible tier ladder for partners (e.g., *Verified → Track Record → Capacity-Built Partner* or similar), structurally part of the partner page chrome. M&E, safeguarding, and storytelling each get a named home in the IA (`/assurance` per the platform spec is correct — make sure it's reachable from the partner card, not only the footer).

### #7 — Graduation visibility (HMW-9)

- **No best-in-class exemplar.** This is a structural blank spot in the entire category. GiveDirectly's UCT thesis explicitly does *not* graduate; GlobalGiving lists partners indefinitely; M-Changa has no concept of graduation; GiveWell evaluates programs not org lifecycles.
- **Steal nothing — invent.** Mercy Heart belongs as a top-level nav (`/graduation` per platform spec) and as a proof block on the institutional landing, not as an About footnote. This is whitespace and competitive differentiation simultaneously.

### #8 — Tonal fit

- **Best-in-class (institutional):** **GiveWell's unsentimental, footnoted, sector-literate voice.** Charity Navigator's calm-authority-with-tables.
- **Best-in-class (retail Kenya):** **M-Changa's Swahili-tinted, harambee-coded copy** — feels Kenyan, not translated.
- **Steal:** Real Swahili in retail chrome (not just sprinkled in body copy — M-Changa is half-hearted here, this is a winnable battle). For institutional, prune adjectives. If a sentence could appear in a nonprofit brochure, rewrite it.

### #9 — Design quality

- **Best-in-class:** **GiveDirectly post-2023 redesign.** Editorial display sans, generous whitespace, eye-level dignity photography, dashboard sections that look like Bloomberg terminals next to recipient narrative that looks like a magazine feature.
- **Steal:** Permission to be quiet. The "warm storytelling" direction shouldn't be saccharine; the "data-led" direction shouldn't be cold. GiveDirectly does both at once.

### #10 — Roadmap implication

- **Best-in-class:** **OneKitty.** Bootstrapped, mobile-first, started narrow (kittys + chamas + events), grew. Buildable v1.
- **Anti-pattern:** GlobalGiving's Accelerator + Tier Ladder + DAF Direct + corporate match + crypto + Gift Aid + cheque + multi-currency — built over 20 years, not a v1 surface area.
- **Steal:** Resist feature creep in v1. STK push + Pesalink fallback + manual paybill fallback + DAF Direct + bank wire for institutional + quarterly partner reports. That's it. No crypto, no employer match, no rewards tiers in v1.

---

## Patterns to steal — by prototype direction

The three directions in `prototypes/` each lean toward a different competitor cluster.

### Direction A — `warm-storytelling`

Closest competitors: **JustGiving** (event/hero photography), **Chuffed** (curated movement framing), **GlobalGiving** (narrative project pages). Watch out for the GoFundMe gravity well of victim photography.

**Steal:**
- JustGiving's **fundraiser-as-hero** framing inversion. The CBO leader is the protagonist, not the beneficiary in need. Use first-person video and named portraits.
- Chuffed's **anonymity-as-donor-right** toggle. Some Kenyan donors will give precisely because they can be private about it (religious modesty around almsgiving; reputational risk if a campaign turns out fake). Default opt-out of the donor wall, with a "show me publicly" toggle.
- GlobalGiving's **"Project Leader" attribution** on every partner page — name, photo, voice. Steal the structural element; ditch the donation-tier ladder.

**Avoid:**
- GoFundMe's hero pattern (full-bleed beneficiary face + urgent plea text) — disqualifying per rubric anti-patterns.
- "$X buys Y" tier ladders — disqualifying per rubric anti-patterns.

### Direction B — `data-led-impact`

Closest competitors: **GiveDirectly** (dignity + dashboard), **GiveWell** (show-your-work rigor), **Charity Navigator** (beacon-style scoring).

**Steal:**
- GiveDirectly's **three-layer M&E stack**: live partner-authored newsfeed + public performance dashboard + downloadable methodology/evidence library. Three credibility surfaces beat one.
- GiveWell's **linked spreadsheet pattern.** Even when nobody opens it, its existence signals rigor. Every partner page gets a public methodology note: how outcome data is collected, who verified it, what the limitations are.
- Charity Navigator's **4-beacon visual model** — translatable to a Weza scoring rubric (Capacity / M&E Quality / Safeguarding / Governance). Show each as a clearly labeled score on the partner card.
- Integration or replication of **GiveRadar's integrity score** as a third-party trust marker.

**Avoid:**
- Charity Navigator's **financial-ratio vanity metrics** (overhead %, exec comp as % of expenses) — disqualifying per rubric anti-patterns. Penalizes the capacity investment small CBOs need to grow.
- GiveWell's deliberate visual under-design — the rhetoric works for them only because they've earned 15 years of credibility. The Care Fund doesn't have that credit yet; the data-led direction needs to feel current, not austere-for-austerity's-sake.

### Direction C — `marketplace`

Closest competitors: **M-Changa** (Kenyan-native browse-and-pick), **GlobalGiving** (vetted long-tail), **GoFundMe** (category tiles).

**Steal:**
- M-Changa's **paybill + STK + USSD parallel rails** as a structural feature, not a fallback. Surface all three on every partner page.
- GlobalGiving's **vetting-status visible on every partner card** (the public tier badge). The marketplace direction needs the curation cue at the card level, not buried in a partner detail page.
- OneKitty's **WhatsApp receipt streaming** — pipe donation receipts and quarterly impact updates into the donor's WhatsApp. Email is not where Amani's reading lives.

**Avoid:**
- M-Changa's **lack of any quality filter at the discovery layer** — a medical-emergency individual fundraiser looks identical to a vetted CBO. This is the gap The Care Fund fills. If the marketplace direction lets unvetted entries blend with vetted ones, it has lost the wedge.
- GoFundMe's **category-tile-as-only-organization** model. The Care Fund's IA should support both region-led browse (Coastal, Western, Central) and thematic-portfolio browse (Child Welfare, Climate Resilience) — per platform spec `/portfolios`. Categories alone are too thin.

---

## Anti-patterns explicit disqualifier zone

The rubric calls out five anti-patterns. Concrete competitor examples for each, to make the disqualifier criterion teachable.

| Anti-pattern | Concrete competitor manifestation | Why disqualifying for The Care Fund |
|---|---|---|
| **Poverty porn** | GoFundMe medical-emergency hero — sick child face, plea text. M-Changa funeral campaigns. | Corrodes dignity, triggers "is this a scam?" reflex, conflicts with HMW-11. |
| **White savior framing** | GlobalGiving's "$25 buys 5 mosquito nets" donation tiers. Western-donor-as-buying-outcomes UI grammar. | Positions Kenyan partners as objects-purchased-for. Conflicts with Weza UVP. |
| **Vanity metrics** | GoFundMe's "100% to recipients" tipping rhetoric. Charity Navigator's overhead-ratio scoring. | Hides operational reality; punishes capacity investment. Erodes the trust we're trying to build. |
| **Dark patterns in checkout** | GoFundMe's opt-out tip slider at 15% default — the 2025 nonprofit-pages scandal where 1.4M pages were created without consent at 15–17% defaults. | Reputationally toxic with Kenyan donors who already default to NGO skepticism. Non-negotiable. |
| **AI-generated beneficiary photography** | Not a verified competitor practice yet — but emerging. | Disqualifying full stop. Use real consented photography or wait. |

---

## Feature parity matrix

How The Care Fund's planned v1 surface compares to the competitive set on the dimensions that matter for both personas.

| Capability | GoFundMe | JustGiving | Chuffed | GlobalGiving | GiveDirectly | GiveWell | Charity Nav | M-Changa | OneKitty | **The Care Fund v1** |
|---|---|---|---|---|---|---|---|---|---|---|
| **Curation / vetting** | ✗ open | ◐ registered charity | ✓ values-vetted | ✓ 2-stage Accelerator | n/a single-impl | ✓ research-rigorous | ◐ external rater | ✗ open | ✗ open | **✓ Weza-vetted, tiered** |
| **M-Pesa STK push** | ✗ | ✗ | ✗ | ◐ via M-Changa partnership | n/a recipient-side | ✗ | ✗ | ✓ | ✓ | **✓ default tab** |
| **Manual paybill fallback** | ✗ | ✗ | ✗ | ◐ via M-Changa | n/a | ✗ | ✗ | ✓ | ✓ | **✓ on every page** |
| **Pesalink bank fallback** | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ◐ | ◐ | **✓ v1** |
| **DAF Direct (US institutional)** | ✗ | ✗ | ✗ | ✓ embedded on project pages | ✓ dedicated page | ✓ dedicated page | ✓ Giving Basket | ✗ | ✗ | **◐ v1.1 (open Q on fiscal host)** |
| **UK Gift Aid** | ◐ | ✓ native | ✗ | ✓ via UK entity | ✓ via UK entity | ✓ via Effective Ventures UK | ✗ | ✗ | ✗ | **◐ open Q on UK setup** |
| **KRA tax receipts (Kenya)** | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ◐ partner-issued | ✗ | **✓ v1** |
| **Recurring giving** | ✓ 5% fee | ✓ | ✓ regular giving | ✓ monthly | ✓ monthly | ✓ monthly | ◐ via Giving Basket | ✗ | ✗ | **✓ v1 (M-Pesa Ratiba integration)** |
| **Quarterly partner reporting (M&E)** | ✗ | ✗ | ✗ | ✓ required every 3 mo | ✓ live + dashboard | ◐ annual | ✗ | ✗ | ✗ | **✓ v1 (one photo / one paragraph / one number for retail; templated for institutional)** |
| **Public donor wall** | ✓ | ✓ leaderboard | ✓ opt-out | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ WhatsApp | **✓ default-on, opt-out** |
| **Audited financials downloadable** | ✗ | ◐ via charity registration | ✗ | ◐ on accelerator | ✓ public | ✓ public | ◐ 990 link | ◐ on request (Hanifa proof) | ✗ | **✓ for institutional surface** |
| **Safeguarding policy + audit cadence** | ✗ | ✗ | ✗ | ✗ | ◐ | ✗ | ✗ | ✗ | ✗ | **✓ Weza UVP — visible on every partner page** |
| **Graduation visibility** | ✗ | ✗ | ✗ | ✗ | ✗ structurally absent | ✗ | ✗ | ✗ | ✗ | **✓ `/graduation` + Mercy Heart proof block — uncontested whitespace** |
| **Portfolio / pooled fund SKU** | ✗ | ✗ | ✗ | ◐ themed funds | ✗ single-implementer | ✓ Top Charities Fund | ✗ | ✗ | ✗ | **✓ `/portfolios` for Eleanor** |
| **Swahili UI** | ✗ | ✗ | ✗ | ✗ | ◐ recipient side | ✗ | ✗ | ◐ in copy, not chrome | ✗ | **✓ v1 chrome bilingual** |
| **WhatsApp receipts** | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ chatbot | **◐ v1.1** |
| **USSD donate path** | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ `*483*57#` | ✗ | **◐ v1.1 (validate Amani demand first)** |

Legend: ✓ shipped, ◐ partial/conditional, ✗ absent.

The matrix shows the wedge concretely: no competitor combines **curation + M-Pesa-native + KRA receipts + quarterly M&E + safeguarding + graduation visibility + portfolio SKU**.

---

## Positioning vs. the two closest competitors

### vs. M-Changa (retail Amani)

M-Changa is the de facto Kenyan crowdfunding category. The Care Fund cannot beat them on category awareness, USSD ubiquity, or paybill habit. But M-Changa has structural blind spots:

1. **No curation at the discovery layer.** A medical-emergency individual harambee looks identical to a vetted CBO. Amani's #1 expressed pain ("I can't tell which CBOs are legitimate") is unaddressed.
2. **No outcomes reporting.** Donation is one-shot; there is no "what your money did" mechanism. M-Changa is built for the harambee, which by definition has no after-story.
3. **No recurring mechanism for organizational support.** Every donation is a one-shot. Wrong for sustaining a CBO.
4. **Organization-shaped pages don't exist.** The page chrome assumes one beneficiary, one tragedy. A CBO with a 3-year theory of change has to crowbar itself into the harambee template.
5. **Fee is the highest in market.** 4.25% vs. OneKitty's 2.5%.

**Positioning sentence (retail):** *"M-Changa is where you give to your cousin's medical fundraiser. The Care Fund is where you give to a Kenyan organization you can see, with a quarterly report on what your money did."*

### vs. GiveDirectly (institutional Eleanor)

GiveDirectly is the gold standard for an Eleanor flow. The Care Fund cannot beat them on cash-transfer evidence, dashboard sophistication, or RCT depth. But GiveDirectly has three structural gaps to exploit:

1. **Single-implementer, not portfolio.** Eleanor who wants exposure to *Kenyan civil society as a sector* — youth programs, women's cooperatives, mental health, climate resilience — has nowhere to go on GiveDirectly. The Care Fund is *a curated portfolio of CBOs*, each running a different theory of change.
2. **Cash transfers don't build local institutions.** GiveDirectly explicitly does not capacity-build the communities it serves — that's by design (anti-paternalism). The Care Fund's wedge is the opposite design choice: it funds *Kenyan-led organizations* and embeds capacity-building as part of the partnership.
3. **The donor experience is OECD-coded.** Despite Kenyan beneficiaries, GiveDirectly's site, language, payment rails, and tax-receipt infrastructure are built for OECD donors. The Care Fund's diaspora-and-mid-income-Kenyan audience is structurally underserved.

**Positioning sentence (institutional):** *"GiveDirectly sends cash to households. The Care Fund builds the Kenyan organizations serving them — vetted, M&E-instrumented, and built for both diaspora and institutional donors who want portfolio exposure to Kenyan civil society, not just to poverty."*

These two sentences should drive hero copy on `/for-kenyans` and `/for-funders` respectively in the next prototype iteration.

---

## Open questions surfaced by this analysis

Questions the competitive read cannot resolve — to take into the rubric scoring session or to flag for user research.

1. **Donor-tip vs. flat-fee.** Chuffed proves the donor-tip model is *ethically defensible* when explicit; GoFundMe proves it is *reputationally toxic* when opaque. Which side of the line is The Care Fund? Open Q in platform spec already (partner share of platform overhead). Decision affects checkout UX.
2. **Anonymous vs. public donor wall default.** Kenyan retail context suggests public-default (M-Changa pattern) for social proof; religious-modesty and reputational-risk considerations argue for anonymous-default (Chuffed pattern). Probably needs A/B in v1.
3. **Where does The Care Fund sit on the GiveWell ⟷ GlobalGiving axis?** Both are "curated" but radically different (GiveWell recommends ~4 charities, GlobalGiving lists ~600+). Where does Weza's curation bar sit? This is the partner-pipeline question, not just a UI question.
4. **Mercy Heart graduation framing — proof point or product feature?** The analysis suggests graduation is *uncontested whitespace* in the category. But "graduation rate" as a portfolio metric needs >1 datapoint to be credible to Eleanor. Open Q: when does The Care Fund have enough graduations to lead with the metric vs. lead with the narrative?
5. **WhatsApp-native receipts (OneKitty pattern) — v1 or v1.1?** If Amani's reading lives in WhatsApp, an email-only reporting cadence under-performs. But WhatsApp Business API + content moderation + receipt formatting is non-trivial. Likely v1.1, but worth validating with retail user research.
6. **GiveRadar integrity-score integration vs. replication.** They've already done the upstream PBO Authority data work. Partnering would shortcut Weza's vetting compute; replicating would let Weza own the brand of the score. Trade-off needs an explicit call.

---

## Sources

Personal-cause:
- [GoFundMe Pricing](https://www.gofundme.com/c/pricing) · [Giving Guarantee](https://www.gofundme.com/c/safety/gofundme-guarantee) · [Pro content blocks](https://prosupport.gofundme.com/hc/en-us/articles/37288800701467-Content-blocks-in-legacy-campaigns) · [Sticky donate button](https://prosupport.gofundme.com/hc/en-us/articles/43698066043035-Sticky-donate-button-FAQs) · [2025 release notes](https://prosupport.gofundme.com/hc/en-us/articles/45231047214875-Release-notes-2025) · [Design system writeup (Barrera)](https://www.lancebarrera.com/gofundme-design-system) · [DAF tip rhetoric (Proximate)](https://www.proximate.press/latest-stories/gofundme-disrupts-the-daf-industry---seeking-13-5-in-tips) · [Nonprofit pages scandal (Momentive)](https://momentivesoftware.com/blog/gofundme-nonprofit-scandal/)
- [JustGiving Fees](https://www.justgiving.com/about/fees) · [Platform fee removal](https://blog.justgiving.com/platform-fee-free/) · [July 2025 redesign](https://blog.justgiving.com/new-justgiving-features-updates-july-2025-release-notes/) · [Page creation guide](https://www.justgiving.com/for-fundraising/how-to-create-a-fundraising-page) · [Giving Checkout](https://www.justgiving.com/for-charities/products/giving-checkout) · [Guest checkout](https://help.justgiving.com/hc/en-us/articles/360006582258-What-is-Guest-Checkout-) · [Crowdfunding safety](https://justgiving.blackbaud.com/crowdfund/how-to-crowdfund/justgiving-crowdfunding-safety-tips)
- [Chuffed Pricing](https://chuffed.org/pricing) · [Create a page](https://chuffed.org/how-it-works-crowdfunding/create-your-page) · [Fees docs](https://docs.chuffed.org/en/articles/6065409) · [Compare social-cause platforms](https://chuffed.org/compare)

Curated / portfolio:
- [GlobalGiving Vetting](https://www.globalgiving.org/aboutus/how-it-works/vetting/) · [GG Rewards tiers](https://support.globalgiving.org/hc/en-us/articles/360026176912-How-are-GG-Rewards-Statuses-Determined) · [Accelerator terms](https://www.globalgiving.org/accelerator-terms/) · [Brand guide](https://assets.globalgiving.org/brand/GlobalGiving-Brand-Guide.pdf) · [Project reporting](https://support.globalgiving.org/hc/en-us/articles/360026175952-How-do-I-make-a-great-report) · [Gift Aid](https://help.globalgiving.org/customer/en/portal/articles/2705022-what-is-gift-aid-)
- [GiveDirectly Kenya](https://www.givedirectly.org/kenya) · [DAF page](https://www.givedirectly.org/donor-advised-funds) · [Funders + Partners](https://www.givedirectly.org/funders-and-partners) · [Values](https://www.givedirectly.org/givedirectly-values) · [GDLive newsfeed](https://live.givedirectly.org/) · [Redesign (Brooklyn Foundry)](https://brooklynfoundry.com/work/givedirectly-nonprofit-website) · [Siaya RCT](https://www.givedirectly.org/siaya-county-evidence/)
- [GiveWell Top Charities](https://www.givewell.org/charities/top-charities) · [Cost-Effectiveness](https://www.givewell.org/how-we-work/our-criteria/cost-effectiveness) · [Process](https://www.givewell.org/how-we-work/process) · [DAF page](https://www.givewell.org/about/donate/daf) · [2024 Metrics + Impact](https://blog.givewell.org/2025/08/13/givewells-2024-metrics-and-impact/) · [Livelihoods expansion (Sept 2025)](https://blog.givewell.org/2025/09/23/givewell-expands-work-on-livelihoods-programs/)
- [Charity Navigator Methodology (March 2026)](https://www.charitynavigator.org/content/dam/cn/cn/landing-pages/Rating%20Methodology%20Guide%20(Updated%20March%202026).pdf) · [Ratings methodology](https://www.charitynavigator.org/about-us/our-methodology/ratings/) · [Donors prefer 4 beacons](https://www.charitynavigator.org/about-us/news-thought-leadership/donor-preferences-charity-ratings/) · [Discover](https://www.charitynavigator.org/discover-charities/) · [Search](https://www.charitynavigator.org/search)

Kenyan / African:
- [M-Changa](https://www.mchanga.africa/) · [Fees](https://www.mchanga.africa/mchanga-fees) · [Mobile/USSD](https://www.mchanga.africa/mobile-fundraiser) · [FAQ](https://www.mchanga.africa/faq) · [Brandfetch](https://brandfetch.com/mchanga.africa) · [Kellogg Insight](https://insight.kellogg.northwestern.edu/article/a-crowdfunding-app-that-pays-the-bills) · [How We Made It In Africa](https://www.howwemadeitinafrica.com/m-changa-modernising-traditional-fundraising-in-kenya/49464/) · [Hanifa audit (Tuko)](https://www.tuko.co.ke/business-economy/561060-hanifa-releases-audited-m-changa-report-ksh-31m-kenyans-contributed-gen-z-protests/) · [Controversies (Kenya Insights)](https://kenyainsights.com/m-changa-controversies-government-bloggers-accuse-platform-of-funding-anarchy/) · [GlobalGiving partnership](https://www.globalgiving.org/globalgiving-m-changa-parntership/) · [Busara case study](https://busara.global/our-works/understanding-digital-fundraising-in-kenya-a-case-study-with-m-changa/)
- [OneKitty](https://onekitty.co.ke/) · [About](https://www.onekitty.co.ke/about-us) · [TechCabal WhatsApp coverage](https://techcabal.com/2025/04/01/onekitty-crowdfunding-whatsapp-chatbots/) · [Parsers.vc profile](https://parsers.vc/news/250403-the-rise-of-onekitty--transforming/)
- [Thundafund](https://thundafund.africa/) · [SME SA review](https://smesouthafrica.co.za/brands/thundafund/)
- [Pesalink](https://pesalink.co.ke/) · [Transfi rails overview](https://www.transfi.com/blog/kenyas-payment-rails-how-they-work---m-pesa-pesalink-mobile-payment-innovation) · [World Bank PesaLink case](https://fastpayments.worldbank.org/sites/default/files/2021-09/World_Bank_FPS_Kenya_PesaLink_Case_Study.pdf) · [Paystack Pesalink launch](https://paystack.com/blog/product/pay-with-pesalink-is-now-live-in-kenya)
- [Lipisha float top-up](https://support.lipisha.com/kb/how-to-s/how-to-topup-up-m-pesa-float-on-my-bulk-account) · [Safaricom Lipa na M-PESA](https://www.safaricom.co.ke/lipa-na-m-pesa) · [M-PESA charges 2025](https://www.safaricom.co.ke/personal/m-pesa/mpesa-charges) · [Techweez fees 2025](https://techweez.com/2024/12/30/m-pesa-charges-withdrawal-and-send-money-fees-2025/) · [IntaSend STK docs](https://developers.intasend.com/docs/m-pesa-stk-push)
- [GiveRadar Kenya](https://giveradar.com/country/kenya/) · [Today Africa platform list](https://todayafrica.co/crowdfunding-platforms-in-africa/) · [Tracxn Kenya crowdfunding (Jan 2026)](https://tracxn.com/d/explore/crowdfunding-startups-in-kenya/__bINnhm1c_BZIXdvbLQU8Nyr9cQVao4WWyJ9j5Gzk5uc/companies) · [CrowdSpace Kenya directory](https://thecrowdspace.com/directory/crowdfunding-platforms-in-kenya/) · [Bowmans PBO Act](https://bowmanslaw.com/insights/kenya-the-public-benefits-organisations-act-now-operational/) · [Risevest acquires Hisa](https://risevest.com/blog/risevest-acquires-hisa) · [PesaZetu deadpool](https://tracxn.com/d/companies/pesazetu/__cL6L2D6r0yGyJdabW9B8gt7TZHGsNwY59ow7T9jdrWA)
