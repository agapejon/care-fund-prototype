# The Care Fund — Prototype Workspace

**Working name:** The Care Fund · `thecare.fund`
**Status:** Prototypes / direction-setting. Not a product yet.

A donation platform for small Kenyan community-based organizations (CBOs) doing humanitarian, development, aid, and welfare work. Like GoFundMe or GiveDirectly — but curated, accountable, and capacity-supported by Weza.

The name reads two ways on purpose:
- **For Amani (retail Kenyan donor):** "care" = the human warmth of giving to someone specific
- **For Eleanor (institutional / DAF / family office):** "Fund" = a structured allocation vehicle with assurance and reporting

The `.fund` TLD reinforces the second reading for funders without losing the first reading for retail.

---

## Hosted gallery

Once GitHub Pages is enabled for this repository (Settings → Pages → Deploy from branch → `main` / root), the gallery serves at:

> `https://<your-github-username>.github.io/the-care-fund/`

The site is fully static — Tailwind via CDN, Google Fonts, vanilla JS. No build step.

---

## What's in here

```
the-care-fund/
├── index.html                        Gallery chooser (lands here)
├── feature-gallery.html              Multi-voter feature ballot (95 demos)
├── shared/                           Photos + JS catalogs
│   ├── photos/                       16 real partner-context photos
│   ├── partner-data.js               8 partner fixtures
│   ├── features.js                   95-feature catalog
│   └── feature-demos.js              Mini-mockup demo library
├── direction-a-warm-storytelling/    Editorial · partner-as-protagonist
│   ├── retail.html                   Amani (Kenyan retail) surface
│   └── institutional.html            Eleanor (institutional) surface
├── direction-b-data-led-impact/      Fintech-clean · evidence-first
│   ├── retail.html
│   └── institutional.html
├── direction-c-marketplace/          Browse-and-pick · vibrant
│   ├── retail.html
│   └── institutional.html
├── data/
│   └── partners.json                 Partner fixtures (JSON canonical)
└── docs/
    ├── design-thinking/              Empathy maps · JTBD · rubric
    └── specs/                        Platform, audience, data, competitive, gallery specs
```

---

## How to view locally

No build step. Either open `index.html` directly:

```bash
open index.html
```

Or, if your browser blocks `file://` fetches, serve the folder:

```bash
python3 -m http.server 8088
# visit http://localhost:8088
```

---

## What this prototype workspace contains

- **6 design-direction prototypes** (3 visual languages × 2 donor audiences)
- **A feature gallery** with 95 discrete feature decisions, each rendered as a small interactive demo that re-skins under the A/B/C theme toggle
- **Multi-voter ballot** (Love · Like · Maybe · Cut, weighted -2..+2) with JSON export/import for distributed review
- **Real photography** drawn from Weza's program archive (workshops, capacity-building, partner meetings) — illustrative rather than literal, never beneficiary close-ups
- **Specs** for the platform, both donor audiences, the partner data model, competitive landscape, and the gallery itself

---

## What's deliberately not here

- A real payment integration
- A backend or database
- Real M&E pipeline (mocked in demos only)
- Final brand identity (working name — revisit after picking a direction)
- Mobile-app UX (web only for now)
- Real beneficiary photographs (consent + safeguarding rules in `docs/specs/04-partner-data-model.md`)

---

## Decision rubric

The gallery is for evaluating **features**. The six prototypes are for evaluating **visual direction**. They're independent decisions — you could pick Direction B's aesthetic and Direction C's build-your-own-portfolio feature.

For scoring direction, see `docs/design-thinking/04-evaluation-rubric.md`.
For voting on features, set your name in the gallery's top bar and click vote. Votes persist in `localStorage`; export JSON to share across reviewers.

---

## Credits

Photos from Weza Care Solutions' Slack archive (2021–2026), used illustratively with internal-review consent. Partner data sourced from the WezaDev partner registry; donor-facing copy is illustrative pending partner approval before any public use.

---

## License

Internal prototype. Not for public distribution.
