# Platform Spec — give-platform (working name)

**Status:** v0.1, written alongside the prototypes for direction-setting. Not a build spec yet.

## Purpose

A curated giving platform for small Kenyan community-based organizations (CBOs) doing humanitarian, development, aid, and welfare work. Two donor segments, two landing experiences, one shared backend.

## Non-goals (v0)

- Global expansion beyond Kenyan CBOs
- Generic crowdfunding / unvetted listings
- Becoming a payments processor — we ride Mpesa, Flutterwave, Stripe rails
- Replacing Weza's program operations — the platform exposes Weza's work, doesn't replace it

## Target users

- **Retail donor (Amani):** Kenyan mid-income, urban or diaspora, smartphone-native, Mpesa default
- **Institutional donor (Eleanor):** family office, DAF, mid-tier foundation, HNW philanthropy advisor
- **Partner CBO leader:** runs a small Kenyan CBO already in or eligible for Weza's program
- **Weza staff:** curator, M&E officer, safeguarding lead, storyteller, finance

See `../design-thinking/01-empathy-maps.md` for personas.

## Differentiators (Weza UVP)

1. **Capacity building** — partners are coached through phased program development
2. **Impact assurance** — embedded M&E + safeguarding produce verifiable outcomes data
3. **Storytelling** — partner-voiced content, not third-person NGO copy

These three differentiators must be **structurally visible** in the platform's information architecture, not buried in an About page.

## Information architecture (shared)

```
/                                  → router that detects audience hint (UTM, geo, prior visit) and serves retail or institutional landing
/for-kenyans                       → retail landing (Amani)
/for-funders                       → institutional landing (Eleanor)
/partners                          → portfolio browser (filterable)
/partners/[id]                     → partner detail page
/portfolios                        → curated funds (e.g., Child Welfare Portfolio, Coastal Region Fund)
/portfolios/[id]                   → fund detail
/assurance                         → how M&E + safeguarding work (proof page, not marketing)
/graduation                        → Mercy Heart and others (the "we end dependency" page)
/donate/[partner_id]               → single-partner donate flow
/donate/portfolio/[portfolio_id]   → portfolio donate flow
/giver                             → logged-in donor area
/admin                             → Weza staff curation (separate auth)
```

Both retail and institutional surfaces share /partners and /portfolios but with different default views, default sorts, and surfaced metrics.

## Audience-routing logic

A visitor lands on `/`. Decide which experience to show using, in order:

1. **Explicit UTM** — `?audience=retail|institutional`
2. **Prior visit cookie**
3. **Geo + device fingerprint** — Kenyan IP on mobile → retail; non-Kenyan desktop → institutional
4. **Fallback** — show a 2-button chooser ("Give to a specific Kenyan CBO" vs "Allocate to a curated impact portfolio")

The chooser must be reachable from every page, in case the autodetect picks wrong.

## Trust architecture

Two stacks of trust signals, one per persona. Both pull from the same underlying data.

**For retail (Amani's vocabulary):**
- Weza vouches (badge)
- KRA tax-exempt status (where applicable)
- County coordinator endorsement (where applicable)
- "Other Kenyans giving here" count (social proof from peer group)
- First-person video from CBO leader

**For institutional (Eleanor's vocabulary):**
- Safeguarding compliance status + last audit date
- M&E reporting cadence
- Audited financials (downloadable)
- Governance docs (downloadable)
- Theory of change diagram
- Graduation rate across portfolio

## Reporting architecture

- **Retail:** monthly "what your money did" — one photo, one paragraph, one number. SMS or email, donor's choice.
- **Institutional:** quarterly + annual. Templated for principal/board consumption. Downloadable as branded PDF.

Both fed from the same Weza M&E pipeline — same data, different presentation layer.

## Tech direction (post-prototype)

The static HTML prototypes do **not** prescribe the v1 stack. Likely production stack:

- **Frontend:** Next.js (matches `apps/ui`)
- **Backend:** lightweight API in `apps/services` (FastAPI), data persisted in Postgres for transactional state
- **Source of truth for partner narrative content:** the openmind graph (`data-bigquery-wezadev`)
- **Payments:** Mpesa Daraja for retail; Flutterwave for card; Stripe/wire for institutional
- **Identity:** Mpesa-number auth for retail; email + magic link for institutional
- **Admin curation:** Weza staff edit partner narrative via the existing project ops tooling, syndicated to platform

Cross-link: this app is downstream of the openmind partner graph. It does **not** become a second source of truth for partner data.

## Open questions (to resolve before v1)

- Legal entity — does the platform sit inside WezaCare, a new charity vehicle, or a fiscal sponsor?
- Tax-deductibility — Kenya (KRA) vs US (501c3 fiscal host) vs UK (Gift Aid) — three jurisdictions, three setups
- Payment escrow — how do funds sit between donation and partner disbursement
- Disbursement cadence — monthly to partners? quarterly? real-time?
- Partner share of platform overhead — is there a take rate, or is Weza's overhead funded separately
- Brand — `give-platform` is a placeholder; brand work follows direction selection
