# 06 — Feature Gallery

**Status:** v0.1 — written alongside the build of `prototypes/feature-gallery.html`. Inputs for direction selection alongside the rubric (`../design-thinking/04-evaluation-rubric.md`) and the competitive read (`05-competitive-analysis.md`).

## Purpose

The six prototypes evaluate **visual direction at landing-page granularity**. The feature gallery evaluates **discrete feature decisions at unit granularity** — so we can decide *which features to build*, not just *what aesthetic to wrap them in*.

The two axes are independent. We could pick Direction B's aesthetic and Direction C's build-your-own-portfolio feature. The feature gallery makes those decisions legible.

It also gives us a place to test ideas that don't appear in any prototype yet — features pulled from the competitive analysis (Reference card pattern from M-Changa, GDLive newsfeed from GiveDirectly, WhatsApp receipts from OneKitty, etc.) and from adjacent sectors (Spotify Wrapped, Acorns round-up, Wealthfront sliders, Patagonia ledger, Reddit AMA cadence).

## Non-goals

- This is not a roadmap. Voting outcomes inform v1 scope; they don't lock it.
- This is not user research. It's a **structured internal-team decision tool** for The Care Fund's small working group (jonathan + collaborators). External donor validation happens after direction selection.
- It is not a feature spec. Each feature card is a one-paragraph behavior sketch, not an implementation doc.

## Audiences

- **Primary:** the small Care Fund working group reviewing what to build in v1.
- **Secondary:** advisors / board members / prospective Weza staff being briefed on the direction.

## Success criteria

After a single working-group session with the gallery:

1. Each voter has cast a vote on every feature relevant to them (with skip for irrelevant).
2. We have a **Love / Like / Maybe / Cut** rollup per feature, per voter, and aggregated.
3. We have a **disagreement signal** — features with high vote variance get flagged for explicit discussion.
4. We can **export a JSON snapshot** of votes for the record (decisions get hard to remember a quarter later).
5. We can **switch theme A / B / C** to see whether the same feature reads differently under different visual treatments.

## Feature catalog principles

Each feature in the catalog satisfies all of:

1. **Discrete and testable.** It can be voted on in isolation. "Be transparent" is not a feature; "Public ledger of every shilling disbursed" is.
2. **Tagged by source.** Three sources tracked:
    - `in-prototypes` — already rendered in one of the six prototypes
    - `competitive` — observed in the competitive landscape (see `05-competitive-analysis.md`)
    - `novel` — drawn from outside the philanthropy space (fintech, gaming, social, e-commerce, content, climate tech, etc.) and adapted
3. **Tagged by persona served.** `retail`, `institutional`, `partner`, or `all`.
4. **Tagged by category.** Trust · Storytelling · Discovery · Conversion · Retention · Portfolio · Community · Partner Tools · Governance · Cross-sector novel.
5. **Tagged by novelty bet.** `table-stakes` (parity feature, build or lose) · `differentiator` (the wedge) · `novel-bet` (untested, interesting, risky).
6. **Has a short rationale.** One line on why it might matter; one line on the risk.

The catalog targets **~80 features**. Smaller than that and we miss whitespace; larger and voter fatigue dominates the signal.

## Voting model

### Per-feature ballot

Four options. Forced-choice (no neutral middle); skip is separately tracked.

| Vote | Meaning | Numeric weight |
|---|---|---|
| 💚 **Love** | Must-have for v1 | +2 |
| 👍 **Like** | Good for v1.x or v1 if cheap | +1 |
| 🤷 **Maybe** | I see it; I'm unconvinced; talk me into it | 0 |
| ✂️ **Cut** | Don't build; or build later but not now | −2 |
| ⏭ Skip | Not for me; abstain — not counted in aggregate |

The asymmetric −2 for Cut (versus +1 for Like) is intentional. A team should be biased against feature creep; the scoring should bias the same way.

### Multi-voter model

- Each voter sets a **voter name** at the top of the page (free text; persisted in `localStorage`).
- Votes are stored under `tcf_votes_<voter-slug>` — one localStorage key per voter.
- The aggregate view reads all `tcf_votes_*` keys present in localStorage and combines them.
- For a shared review session: voters take turns on one machine. Each voter switches their name; their previous votes load.
- For a distributed review: voters open the gallery in their own browser, vote, then **export their votes as JSON** and the working group merges.

This is a **deliberately low-fi sync model** — no backend, no auth, no sign-in flow. It's a prototype gallery; the cost of adding a server outweighs the value.

### Aggregate signals

| Signal | Definition | Use |
|---|---|---|
| **Consensus Love** | ≥3 voters Love, 0 voters Cut | Build candidates |
| **Consensus Cut** | ≥3 voters Cut, 0 voters Love | Don't build |
| **Contested** | At least one Love AND at least one Cut | Surface for working-session discussion |
| **Quiet** | All Maybes / Skips | Reframe the feature or remove it |

## Theme toggle behavior

A single top-bar toggle: **Direction A · Direction B · Direction C**.

When toggled, the gallery re-skins itself to match the visual language of the chosen prototype direction:

- Typography (Fraunces serif / Inter sans / DM Sans + Instrument Serif)
- Color palette (cream/terracotta/forest / white/slate/blue / cream/green/lime)
- Card chrome (sharp-corner editorial / rounded fintech / rounded-2xl marketplace)
- Button shape (rounded-full / rounded-md / rounded-full)

The feature data is identical across themes. **Only the wrapper is restyled.** This is by design — the question we're testing is "does the same feature land differently under different visual treatments?" If the answer is no for most features, the visual direction can be picked independently of feature scope. If the answer is yes for some features, those are the ones where direction and feature have to be picked together.

## Filters

A persistent filter bar with chip-style toggles:

- **Persona**: retail · institutional · partner · all (multi-select)
- **Category**: 10 categories (multi-select, default all on)
- **Source**: in-prototypes · competitive · novel (multi-select)
- **Novelty bet**: table-stakes · differentiator · novel-bet
- **Vote status (for the current voter)**: voted / unvoted — collapses already-voted features
- **Aggregate signal**: consensus-love · consensus-cut · contested · quiet

The default view is "everything, unvoted-first."

## Export

A single **Export votes** button:

- Exports the current voter's votes as a JSON blob (downloaded as `tcf-votes-<voter>-<timestamp>.json`).
- An **Export aggregate** button exports the combined-across-all-voters tally as a separate JSON.
- An **Import votes** input accepts JSON from another voter — merges into local storage under that voter's name.

This is how distributed review converges back to one tally.

## Information architecture

```
/prototypes/feature-gallery.html
├── Top bar
│   ├── Brand strip (The Care Fund / Feature Gallery)
│   ├── Voter name input
│   ├── Theme toggle (A · B · C)
│   └── Export controls
├── Filter rail (left or top, responsive)
│   ├── Persona
│   ├── Category
│   ├── Source
│   ├── Novelty bet
│   ├── Aggregate signal
│   └── Reset filters
├── Tally summary (right rail or top, responsive)
│   ├── Total features in catalog
│   ├── Voted vs unvoted for current voter
│   ├── Aggregate consensus-love count
│   ├── Aggregate consensus-cut count
│   └── Aggregate contested count
└── Feature grid (main)
    └── Feature cards
        ├── Title + emoji
        ├── Category chip + persona chip + source chip + novelty-bet chip
        ├── Description (1 short paragraph)
        ├── Rationale (1 line "why") + risk (1 line "what could go wrong")
        ├── Prototype refs (where this feature appears, if any)
        ├── Competitive ref (where this pattern comes from, if borrowed)
        ├── Vote buttons (Love / Like / Maybe / Cut / Skip)
        └── Aggregate badge (when ≥2 voters have weighed in)
```

## Acceptance criteria

The gallery passes if:

- It loads with zero build step (open `feature-gallery.html` from the file system).
- It persists votes across browser refresh.
- It supports at least 5 simultaneous voter identities without collision.
- It can render every feature in the catalog under every theme without layout breakage.
- A new feature can be added by appending one object to the JS catalog (no other edits required).
- Export round-trips: a JSON exported from one browser, imported into another, produces identical state.
- Filter combinations are non-destructive (clearing a filter restores hidden cards).

## Out of scope for v0 of the gallery

- Server-backed multi-voter (a Google Sheet or Notion DB could be retrofit later).
- Comment threads on features (free-text "what would change my mind" rationale).
- Versioning of the catalog itself (which features were on the ballot a quarter ago).
- Mapping votes back into the prototype HTML (i.e., auto-disabling a feature in a prototype when it's voted Cut).
- Side-by-side feature compare (the filter view + theme toggle does most of this job for v0).

If the working group uses the gallery once and finds it useful, the upgrade priorities in order are: (1) commenting per feature, (2) versioning of the catalog, (3) server-backed multi-voter sync.

## Files

```
apps/give-platform/prototypes/
├── feature-gallery.html        # the gallery page
└── shared/
    ├── features.js             # the catalog (JS array)
    └── partner-data.js         # already exists
```

The catalog is intentionally hand-maintained rather than pulled from the openmind graph — feature scope is a strategic decision, not a data extract.

## Linking from the gallery index

The existing `prototypes/index.html` adds a prominent entry point above the three direction sections — "🗳️ Vote on individual features" — so reviewers can choose to compare directions visually, vote on features discretely, or both. Order in the IA: feature voting before direction comparison, since features are the more granular decision.
