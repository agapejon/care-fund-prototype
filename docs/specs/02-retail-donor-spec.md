# Retail Donor Spec — `/for-kenyans`

**Persona:** Amani — Kenyan mid-income urban professional, smartphone-native, Mpesa default. See `../design-thinking/01-empathy-maps.md`.

## North-star user flow

> Amani lands on the page, scans for 5 seconds, taps one partner that catches his attention, reads a 30-second story, taps "Give monthly," picks an amount, gets an Mpesa STK push on his phone, enters his PIN, and is done. Total time: under 90 seconds.

## Page-by-page

### `/for-kenyans` — landing

**Above the fold (mobile-first):**
- Hero image: a specific CBO leader, full bleed, eye contact
- Headline: persona-resonant, Kenyan-voiced, NOT translated NGO copy
- Subhead: clarifies the offer in one line — "Give monthly to a Kenyan organization Weza has vouched for"
- Primary CTA: "See who you can support" (scrolls to partner cards)

**Mid-page:**
- Partner card grid (4–6 partners)
  - Each card: hero photo, CBO name, county, one-line tagline, monthly ask in KES, "back this" button
- "How we choose who's on this page" — 3-step trust explainer (Weza curates → M&E checks → safeguarding verified)

**Lower page:**
- A grad story (Mercy Heart) — single image + 2-line quote
- Mpesa logo + "Pay with Mpesa in 30 seconds" reassurance
- FAQ accordion: How do I pause? Is this real? Where does the money go?

### `/partners/[id]` — partner detail

**Above the fold:**
- CBO leader portrait + name + role
- Pull quote (one sentence, ideally the `leader.quote` from `partners.json`)
- County + region tag
- "Back this organization" button

**Story section:**
- Story hook (the `story_hook` field) — one short paragraph
- Photo of program in action
- 3 active program bullets

**Trust + impact section:**
- Impact metric tile (e.g., "38 children kept out of institutional care, Jan–May 2026")
- Safeguarding + M&E status badges, with "what does this mean" tooltips
- Weza vouches badge

**Footer-ish:**
- "Other Kenyans giving here: 247 monthly donors"
- FAQ accordion specific to this partner

### `/donate/[partner_id]` — donate flow

**Step 1 — amount:**
- 4 preset amounts in KES (e.g., 500, 1000, 2500, 5000) + custom
- Toggle: One-time vs Monthly (default: Monthly, with a quietly-visible "pause anytime" link)
- "What KES X means for this partner" — one-line concrete equivalent

**Step 2 — phone number:**
- Mpesa phone number input (default to +254 country code, validated locally)
- "We'll send you a confirmation via SMS" reassurance
- No password creation. No email required. Phone number is identity.

**Step 3 — Mpesa STK push:**
- "Check your phone — enter your Mpesa PIN to confirm"
- Visual: phone illustration with STK push overlay
- Real-time status (polling/websocket)

**Step 4 — confirmation:**
- "Asante. You just backed [Partner name]."
- What happens next: "We'll send you a photo update in 4 weeks. You can pause anytime by replying STOP."
- Optional: "Tell your friends" share buttons (WhatsApp prominent)

## Trust signal strategy

Lead with signals Amani actually checks:

1. **A specific human leader** with a name and a face
2. **A specific Kenyan county** — geography matters
3. **Weza vouches** — Weza is the brand he must learn to trust
4. **Other Kenyans are giving here** — peer-group social proof
5. **Mpesa as payment** — payment-rail familiarity = trust

Things to deprioritize on the retail surface (still present, but not above the fold):

- M&E framework details (he doesn't read jargon)
- Audited financials (he won't open the PDF)
- Theory of change (sector vocabulary he doesn't share)

These move to the **institutional** surface where they're hired for the job.

## Recurring + pause

- Monthly default; one-time available
- "Pause anytime" link visible on every donor-area page
- Pause = pause; not pause-then-trick-into-charging. Re-confirmation required to resume.
- SMS reply "STOP" pauses. Replies "RESUME" resumes. Don't gate behind a portal.

## Reporting cadence

Every 4 weeks, Amani gets ONE message via his channel preference (SMS default, email opt-in):

- One photo
- One sentence from the CBO leader
- One number (e.g., "38 children supported this month")

That's it. Not a newsletter. Not a roundup. One specific thing his money did.

## What we explicitly do NOT do on the retail surface

- No email capture wall before browsing
- No password
- No credit card as default
- No "donate to the platform" — he picks a specific CBO
- No urgency manipulation ("Only 3 days left!")
- No countdown timers
- No pre-selected upsells
- No guilt-loaded copy
- No images that strip partner dignity

## Success metrics

- **Conversion:** % of partner-detail-page views → completed donation
- **Time-to-donation:** P50 from landing to STK confirmation
- **Retention:** % of monthly donors still active at 6 months
- **Pause rate:** % paused within 60 days (high = a problem with how we set expectations)
- **Referral:** % of donors who share / refer

We do NOT optimize for average donation size on retail — that's a misaligned metric for Amani.

## Open questions

- Should there be a "give to a portfolio" option on the retail surface, or is portfolio strictly institutional? (Prototypes test both.)
- Do we let Amani give in someone else's name (memorial/honorific)? Defer to post-v0.
- Diaspora UX — same flow, with USD/GBP equivalents? Likely yes, same flow with currency toggle.
