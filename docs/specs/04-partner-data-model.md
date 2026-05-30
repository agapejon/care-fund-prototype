# Partner Data Model

What we display about each partner, where the data comes from, who owns it, and what the platform is NOT permitted to fabricate or infer.

## Source of truth

The **openmind graph** (`data-bigquery-wezadev` namespace) is the authoritative source for partner registry data. The platform is downstream — it reads, it does not write back.

Three categories of data:

| Category | Owner | Source | Updated |
|---|---|---|---|
| Registry facts | Weza Programs | BigQuery sync → openmind graph | Real-time / nightly |
| Narrative content | Partner CBO (Weza-supported) | Curated in graph entity records | Per content cycle |
| Operational metrics | Weza M&E pipeline | M&E system → openmind graph | Monthly minimum |

## Schema (matches `data/partners.json`)

### Required, registry-sourced

| Field | Type | Meaning | Source |
|---|---|---|---|
| `id` | string (kebab-case) | Stable identifier for URLs and joins | Generated from name |
| `name` | string | Official registered name | Registry |
| `county` | string | Primary county of operation | Registry |
| `region` | string | Kenya region grouping | Derived from county |
| `founded` | integer | Year founded | Registry |
| `sectors` | array of strings | From a controlled vocabulary | Registry + Weza taxonomy |
| `weza_phase` | enum | Phase 1 / 2 / 3 / Graduated / Peer Partner / Denied | Weza Programs |
| `safeguarding_status` | enum + date | "Compliant — last audit YYYY-MM" or "In development" or "Closed" | Weza Safeguarding |
| `me_status` | string | M&E reporting cadence + most recent | Weza M&E |

### Required, narrative-sourced (CBO-voiced, Weza-supported)

| Field | Type | Meaning | Authorship |
|---|---|---|---|
| `tagline` | string (≤100 chars) | One-line value statement | Partner-drafted, Weza-edited |
| `story_hook` | string (1–2 sentences) | A specific, concrete story opener | Partner-drafted |
| `leader.name` | string | CBO leader's name | Partner |
| `leader.role` | string | Their role title | Partner |
| `leader.quote` | string | A direct quote (verbatim, not paraphrased) | Partner |
| `active_programs` | array | What they actually run today | Partner |

### Required, M&E-sourced

| Field | Type | Meaning | Source |
|---|---|---|---|
| `beneficiaries_2025` | integer | People served year-to-date | M&E pipeline |
| `impact_metric.label` | string | What the headline metric measures | M&E framework |
| `impact_metric.value` | string/number | Current value | M&E pipeline |
| `impact_metric.period` | string | Period the metric covers | M&E pipeline |

### Required, financial

| Field | Type | Meaning |
|---|---|---|
| `monthly_ask_kes` | integer | Recurring retail ask in KES |
| `monthly_ask_usd` | integer | Same in USD (FX recalc'd monthly) |
| `annual_budget_usd` | integer | Total annual operating budget |

### Required, visual

| Field | Type | Meaning |
|---|---|---|
| `image_alt` | string | Alt text for the hero image — describes the actual scene, never AI-generated |

### Optional flags

| Field | Type | Meaning |
|---|---|---|
| `display_as` | enum | e.g., `graduated_proof_point` — controls special-case rendering |

## Portfolio aggregates

The `portfolio_aggregates` object is computed (not source of truth). The platform may recompute on the fly. Fields like `total_partners_active`, `combined_annual_budget_usd`, `weighted_safeguarding_compliance` should derive from the partner list, not be hand-maintained.

## Rules — what the platform is NOT allowed to do

1. **No fabricated quotes.** `leader.quote` must be verbatim. If a quote is unattributed, the field is empty.
2. **No fabricated impact numbers.** `impact_metric.value` only renders if it came from the M&E pipeline. No estimation, no extrapolation in donor-facing copy.
3. **No AI-generated images of partners or beneficiaries.** Ever. Either use real photos provided by the partner, or use abstract / symbolic imagery, or leave the slot empty.
4. **No copy that flattens partner agency.** "We help these beautiful people" is forbidden. The CBO is the protagonist of its own story.
5. **No public display of identifying information about beneficiaries.** Especially children. Faces in photographs require documented consent; if in doubt, don't publish.
6. **No "donation suggestion" amounts higher than `monthly_ask_kes`.** The platform should never pressure-anchor donors above the partner's stated need.

## Sync flow (post-v0)

```
WezaDev BigQuery  →  openmind graph (data-bigquery-wezadev)
                                ↓
                  give-platform read API (cached, hourly)
                                ↓
                  Next.js partner pages (ISR, 1-hour revalidate)
```

The prototype workspace uses a frozen `data/partners.json` snapshot to avoid coupling the static prototypes to a running graph.

## Privacy + consent

- Partner-published content (quotes, photos, leader names) is published with documented consent on file with Weza
- Donor-facing aggregate metrics may be public; individual partner financials require partner sign-off
- Beneficiary stories: only with informed consent + (for minors) guardian + (for sensitive cases) safeguarding review
- A partner may request takedown of any content at any time — the platform must comply within 24 hours

## Provenance (per record)

Each partner record should carry, at minimum (not displayed publicly):

- `_provenance.last_synced_at`
- `_provenance.narrative_last_reviewed_by` (Weza staff member)
- `_provenance.narrative_last_reviewed_at`
- `_provenance.partner_approval_date`

This is what we'd be able to point to if a donor or partner ever asked "where did this come from."
