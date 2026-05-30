# Institutional Donor Spec — `/for-funders`

**Persona:** Eleanor — Director of Philanthropy at a family office, DAF manager, or foundation program officer. See `../design-thinking/01-empathy-maps.md`.

## North-star user flow

> Eleanor lands on the page from a peer referral or a sector publication, reads for 3 minutes to triage whether this is serious or not, downloads the diligence pack, scans it on her flight, books a 30-minute call with the Weza portfolio team, then proposes an allocation to her principal. Total elapsed: 2–6 weeks from landing page to commitment.

The retail flow is measured in seconds. The institutional flow is measured in weeks. The design must respect that — no urgency tactics, no countdown timers.

## Page-by-page

### `/for-funders` — landing

**Above the fold (desktop-first; mobile supported but not optimized):**
- Hero: a confident, evidence-led headline — e.g., "A curated portfolio of community-led organizations in Kenya, with embedded impact assurance"
- Subhead: lays out the three differentiators in one line — "Capacity-built. Independently verified. Built to graduate."
- Primary CTA: "Download the portfolio brief" (PDF, gated by email)
- Secondary CTA: "Book a 30-minute portfolio review"

NO emotional photography above the fold. This is deliberate — Eleanor needs to know we lead with rigor, not with stories.

**Mid-page — the assurance model section:**
Three columns, equal weight:

1. **Capacity building** — phased program (Phase 1 → 2 → 3 → graduation), with a Phase-status sankey showing portfolio distribution
2. **Impact assurance** — M&E framework summary; safeguarding compliance dashboard; named M&E lead
3. **Storytelling** — partner-voiced content; first-person video; surfaced at portfolio and partner level

**Mid-page — the portfolio section:**
Two ways to give:

- **Pooled portfolios** (curated by Weza): "Child Welfare Portfolio," "Coastal Region Fund," "Adolescent Girls Fund"
  - Each card: # partners, geographic spread, theory of change link, audited financials link, target allocation size
- **Direct-grantee allocations**: same partner list as retail surface, but with institutional-friendly metrics surfaced first (graduation timeline, M&E status, safeguarding audit date)

**Graduation section (this is unusual, lean into it):**
- A single arresting page module: "Mercy Heart graduated in 2025"
- "Closure is not failure. Closure is the proof that it worked."
- Link to the published case study
- Portfolio-wide graduation rate (today: 1/8 = 12.5%; "target: 30% of portfolio graduated within 7 years of entry")

**Lower-page:**
- Sample reporting (one anonymized quarterly report as a PDF preview)
- Team — named M&E lead, safeguarding lead, portfolio manager, with photos and credentials
- Peer funders / advisory board (when populated)
- FAQ (legal structure, tax-deductibility per jurisdiction, fee structure, etc.)

### `/portfolios/[id]` — portfolio detail

For each curated portfolio:

- Theory of change diagram (visual)
- Partners in this portfolio (list, with weighting)
- Geographic spread (Kenya map)
- M&E framework — KPI list with current values
- Safeguarding posture summary
- Sample report
- Allocation minimums + recommended sizes
- Lead portfolio manager contact

### `/partners/[id]` — partner detail (institutional view)

Same URL as retail, but a **funder-view toggle** in the header rearranges priority:

- Surfaced first: governance, audited financials, M&E status, safeguarding audit, graduation pathway
- Story content still present, but below the diligence stack
- "Schedule a site visit" CTA

### `/donate/portfolio/[portfolio_id]` — allocation flow

Not a donate button. A multi-step *allocation* flow:

**Step 1 — allocation size:**
- Minimum: $25,000 (or local equivalent). Prevents this surface from being a retail UX accident.
- Recommended sizes: $25K, $100K, $500K, $1M+
- Cadence: one-time vs annual commitment (recommend annual)

**Step 2 — funding mechanism:**
- Wire transfer, ACH, DAF transfer, Gift Aid (UK), 501c3 fiscal host (US)
- "Need a different structure? Let's talk" → calendar booking

**Step 3 — reporting preferences:**
- Reporting cadence (quarterly default)
- Branded reporting (Weza-branded vs co-branded vs white-labeled)
- Principal-ready one-pager template selection

**Step 4 — handoff:**
- Not "confirmation." A scheduled handoff call with the portfolio manager.
- Allocation confirmed by signed letter, not by website button.

This is a deliberate design choice: the institutional "checkout" ends in a human conversation, not a transaction confirmation. Otherwise we mis-set expectations for the relationship.

## Trust signal strategy

Lead with signals Eleanor's due diligence actually checks:

1. **Named M&E lead** with credentials
2. **Audit cadence** for safeguarding (not just policy existence)
3. **Graduation rate** — proof we end dependency
4. **Sample quarterly report** — a real artifact she can evaluate
5. **Theory of change** that doesn't read like consultant boilerplate
6. **Peer funders / advisory board** — social proof from sector peers
7. **Legal structure** + jurisdiction-specific tax treatment

Things to demote on the institutional surface (still accessible, not above the fold):

- Emotional partner photos (still present, just not the hero)
- Specific donor testimonials (irrelevant to a sector pro)
- Social media share buttons (the deal happens in email and calls, not on Twitter)

## Reporting cadence

Quarterly + annual. Template:

**Quarterly (8–12 pages):**
- Portfolio dashboard (KPI movement vs targets)
- 2 partner spotlights with outcomes + one story each
- Risk + safeguarding incidents log (yes, including the boring ones)
- Financial: disbursement against allocation
- One-page executive summary at front, designed to be pasted into the principal briefing

**Annual (30–50 pages):**
- Full M&E report
- Graduation cohort review
- Audited financials
- Case studies (3–5)
- Forward-looking allocation strategy

## Discovery + sales funnel

This is implicit on the retail surface. On the institutional surface it's explicit:

- Top of funnel: peer referrals, sector conferences, gated thought leadership (downloadable diligence pack, briefings, op-eds)
- Mid funnel: 30-minute portfolio review call → site visit (in person or video)
- Bottom funnel: allocation proposal → grant agreement → first quarterly report (the real "moment of truth")

## What we explicitly do NOT do on the institutional surface

- No "Donate now" red button. Money moves via grant agreement.
- No countdown / urgency tactics
- No anonymous testimonials
- No glossy charity-brochure language ("Together, we can change the world…")
- No vanity metrics (people-reached counts without outcomes)
- No promising things the M&E pipeline can't actually deliver

## Success metrics

- **Pipeline:** # of institutional conversations initiated per quarter
- **Diligence-pack downloads** as a top-of-funnel signal
- **Conversion to first call:** % of diligence-pack downloads → booked call
- **Conversion to allocation:** % of calls → committed allocation
- **Average allocation size**
- **Allocation renewal rate** at end of year
- **Concentration risk:** % of total allocations from top 3 donors (lower is better)

## Open questions

- Do we publish the diligence pack openly or gate it behind email? (Trade: signal vs lead capture.)
- Do we publish portfolio-level financials in real time, or quarterly?
- Co-design portfolios: at what allocation size do donors get input into composition? ($500K? $1M+?)
- Restricted vs unrestricted: do we accept restricted allocations, or push back?
- Multi-year commitments: minimum length, breakage terms
