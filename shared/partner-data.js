// Embedded partner data for static prototypes.
// Source of truth: ../../data/partners.json. Re-paste contents below when refreshed
// (static HTML can't fetch a sibling file without a server in some browsers, so we inline).
//
// Photo notes: image fields point to ./photos/*.jpg. Photos are drawn from Weza's
// Slack #general channel (workshops, capacity-building, partner meetings) and are
// illustrative rather than literal — they show the kind of work each partner does,
// not necessarily that specific partner. Per spec/04-partner-data-model.md we don't
// publish identifiable beneficiary close-ups in prototypes; rotate before production.

window.PARTNER_SCENES = {
  hero_intimate: "photos/leader-women-under-tree.jpg",
  hero_workshop: "photos/workshop-care-pool.jpg",
  hero_strategy: "photos/workshop-sunlit-strategy.jpg",
  graduation_proof: "photos/cohort-outdoor-graduation.jpg",
  cohort_handbooks: "photos/cohort-with-handbooks.jpg",
  capacity_building: "photos/workshop-large-hall.jpg",
  mentoring: "photos/scene-mural-mentoring.jpg",
  partner_meeting: "photos/scene-partner-meeting.jpg",
  leader_presenting: "photos/leader-presenting-workshop.jpg"
};


window.PARTNER_DATA = {
  "_meta": {
    "source": "data-bigquery-wezadev (openmind graph) + curated for prototype",
    "extracted_at": "2026-05-30"
  },
  "partners": [
    {
      "id": "wezesha-cbo",
      "image": "photos/leader-women-under-tree.jpg",
      "name": "Wezesha Community-Based Organization",
      "tagline": "A women-led safety net for vulnerable families in Nakuru",
      "county": "Nakuru",
      "region": "Rift Valley",
      "founded": 2014,
      "sectors": ["child welfare", "women's economic empowerment"],
      "weza_phase": "Phase 1 — Learning & Decision Making",
      "story_hook": "Started by a circle of mothers who refused to watch another child go hungry on their street.",
      "leader": {
        "name": "Caroline Wangui",
        "role": "Executive Director",
        "quote": "We don't rescue families. We walk with them until they don't need us anymore."
      },
      "beneficiaries_2025": 412,
      "active_programs": ["Family strengthening case management", "Adolescent girls savings circles", "Kitchen garden training"],
      "monthly_ask_kes": 85000,
      "monthly_ask_usd": 660,
      "annual_budget_usd": 14200,
      "impact_metric": { "label": "Children kept out of institutional care", "value": 38, "period": "Jan–May 2026" },
      "safeguarding_status": "Compliant — last audit 2026-03",
      "me_status": "Outcomes reporting quarterly to Weza"
    },
    {
      "id": "collective-community-action",
      "image": "photos/scene-counseling-circle.jpg",
      "name": "Collective Community Action",
      "tagline": "Psycho-social support in 12 government children's institutions across Nairobi",
      "county": "Nairobi",
      "region": "Nairobi",
      "founded": 2009,
      "sectors": ["child welfare", "mental health", "alternative education"],
      "weza_phase": "Phase 2 — Preparing for Transition",
      "story_hook": "The bridge between a child in a state institution and a future they can choose.",
      "leader": {
        "name": "Pastor Daniel Mwangi",
        "role": "Founding Director",
        "quote": "Every child we see has a story the system never asked to hear."
      },
      "beneficiaries_2025": 1840,
      "active_programs": ["Trauma-informed counseling in 12 statutory homes", "Vocational bridge classes", "Family tracing & reintegration"],
      "monthly_ask_kes": 240000,
      "monthly_ask_usd": 1850,
      "annual_budget_usd": 41000,
      "impact_metric": { "label": "Adolescents reintegrated with family", "value": 73, "period": "Jan–May 2026" },
      "safeguarding_status": "Compliant — Weza-trained child protection officers in each unit",
      "me_status": "Real-time case data fed to Weza dashboard"
    },
    {
      "id": "victory-child-empowerment",
      "image": "photos/scene-community-meeting.jpg",
      "name": "Victory Child Empowerment (VCE Kenya)",
      "tagline": "Kisii County's quietest revolution in early childhood development",
      "county": "Kisii",
      "region": "Western",
      "founded": 2017,
      "sectors": ["early childhood", "education", "nutrition"],
      "weza_phase": "Phase 1 — Learning & Decision Making",
      "story_hook": "Where mothers run the playgroups and grandmothers run the kitchen.",
      "leader": {
        "name": "Grace Mokeira",
        "role": "Programs Lead",
        "quote": "We measure success by which children stop being absent on Monday mornings."
      },
      "beneficiaries_2025": 287,
      "active_programs": ["Community-run ECD centers (3 sites)", "Caregiver nutrition coaching", "Birth registration drives"],
      "monthly_ask_kes": 65000,
      "monthly_ask_usd": 505,
      "annual_budget_usd": 10800,
      "impact_metric": { "label": "Children meeting age-appropriate milestones", "value": "82%", "period": "Q1 2026" },
      "safeguarding_status": "In development — Weza capacity build in progress",
      "me_status": "Quarterly outcomes reporting"
    },
    {
      "id": "mercy-heart",
      "image": "photos/cohort-outdoor-graduation.jpg",
      "name": "Mercy Heart Organization",
      "tagline": "What 'graduated' actually looks like — a CBO that no longer needs rescue funding",
      "county": "Meru",
      "region": "Eastern",
      "founded": 2011,
      "sectors": ["child welfare", "family strengthening"],
      "weza_phase": "Phase 3 — Graduated (safe closure)",
      "story_hook": "Mercy Heart finished what it started. The residential home is closed, the children are home, and the team now mentors other CBOs.",
      "leader": {
        "name": "Beth Kagwiria",
        "role": "Founder, now Weza Peer Mentor",
        "quote": "Closure is not failure. Closure is the proof that it worked."
      },
      "beneficiaries_2025": 0,
      "active_programs": ["Peer mentoring for CBOs in Phase 1 and 2", "Family follow-up (24-month post-transition)"],
      "monthly_ask_kes": 0,
      "monthly_ask_usd": 0,
      "annual_budget_usd": 0,
      "impact_metric": { "label": "Children safely reunited with family (lifetime)", "value": 167, "period": "2011–2025" },
      "safeguarding_status": "Closed with full handover documentation",
      "me_status": "Endline evaluation complete; published case study",
      "display_as": "graduated_proof_point"
    },
    {
      "id": "lenana-cbo",
      "image": "photos/leader-at-cbo-gate.jpg",
      "name": "Lenana CBO",
      "tagline": "Working with Maasai families on the edge of Narok",
      "county": "Narok",
      "region": "Rift Valley",
      "founded": 2019,
      "sectors": ["girls' education", "FGM prevention", "pastoralist livelihoods"],
      "weza_phase": "Phase 1 — Learning & Decision Making",
      "story_hook": "A small team going door to door across a county the size of Connecticut.",
      "leader": {
        "name": "Sankale Ole Ntutu",
        "role": "Director",
        "quote": "Our work is not against tradition. It's about giving girls one more option than their grandmothers had."
      },
      "beneficiaries_2025": 198,
      "active_programs": ["Alternative rite-of-passage ceremonies", "Girls' boarding school sponsorship", "Beekeeping cooperative"],
      "monthly_ask_kes": 95000,
      "monthly_ask_usd": 735,
      "annual_budget_usd": 15600,
      "impact_metric": { "label": "Girls supported to stay in school through Form 4", "value": 41, "period": "2024–2026 cohort" },
      "safeguarding_status": "Compliant — Weza-trained safeguarding lead",
      "me_status": "Quarterly to Weza"
    },
    {
      "id": "zion-zone-tennis",
      "image": "photos/leader-presenting.jpg",
      "name": "Zion Zone Tennis Foundation",
      "tagline": "Tennis as the wedge into life skills and scholarship",
      "county": "Kiambu",
      "region": "Central",
      "founded": 2016,
      "sectors": ["sports for development", "scholarships", "livelihoods"],
      "weza_phase": "Phase 2 — Preparing for Transition",
      "story_hook": "If you can hold a tennis racket for two hours, you can hold a job interview for twenty minutes.",
      "leader": {
        "name": "James Otieno",
        "role": "Head Coach & Director",
        "quote": "Most of our players will never play professional tennis. All of them will leave with a CV that actually means something."
      },
      "beneficiaries_2025": 156,
      "active_programs": ["After-school tennis + life skills (3 sites)", "Secondary school scholarship fund", "Coach-the-coach training"],
      "monthly_ask_kes": 120000,
      "monthly_ask_usd": 925,
      "annual_budget_usd": 19500,
      "impact_metric": { "label": "Scholarship recipients enrolled in secondary school", "value": 28, "period": "2026 academic year" },
      "safeguarding_status": "Compliant",
      "me_status": "Outcomes tracked via Weza M&E pipeline"
    },
    {
      "id": "mck-mombasa",
      "image": "photos/scene-case-management.jpg",
      "name": "MCK Mombasa Community Centre",
      "tagline": "Coast-region transition specialists in Tononoka, Mombasa",
      "county": "Mombasa",
      "region": "Coast",
      "founded": 2008,
      "sectors": ["child welfare", "family-based care transition"],
      "weza_phase": "Phase 3 — Implementing Transition",
      "story_hook": "An urban CBO closing its residential program and rebuilding around family-based care.",
      "leader": {
        "name": "Rev. Esther Ndeti",
        "role": "Centre Coordinator",
        "quote": "We are doing what we wish someone had asked us to do twenty years ago."
      },
      "beneficiaries_2025": 94,
      "active_programs": ["Reintegration case management", "Foster carer recruitment + training", "Post-reunification family support"],
      "monthly_ask_kes": 185000,
      "monthly_ask_usd": 1430,
      "annual_budget_usd": 31200,
      "impact_metric": { "label": "Children successfully reunified with family", "value": 47, "period": "Jan–May 2026" },
      "safeguarding_status": "Compliant — full Weza audit 2026-02",
      "me_status": "Real-time case data fed to Weza dashboard"
    },
    {
      "id": "a-childs-hope",
      "image": "photos/workshop-classroom.jpg",
      "name": "A Child's Hope",
      "tagline": "Peer-led CBO mentoring other CBOs through the transition",
      "county": "Nairobi",
      "region": "Nairobi",
      "founded": 2006,
      "sectors": ["peer mentoring", "child welfare", "technical assistance"],
      "weza_phase": "Peer Partner",
      "story_hook": "The CBO that the other CBOs call when they need to figure out something hard.",
      "leader": {
        "name": "Dr. Mary Wanjiru",
        "role": "Executive Director",
        "quote": "We learned everything the slow way. Now we help others learn faster."
      },
      "beneficiaries_2025": 11,
      "active_programs": ["Peer mentoring for 11 CBOs", "Quarterly CBO learning forums", "Open-source safeguarding playbook"],
      "monthly_ask_kes": 145000,
      "monthly_ask_usd": 1120,
      "annual_budget_usd": 24500,
      "impact_metric": { "label": "CBOs receiving structured peer mentorship", "value": 11, "period": "2026" },
      "safeguarding_status": "Compliant — gold standard",
      "me_status": "Network-level outcomes reporting"
    }
  ],
  "portfolio_aggregates": {
    "total_partners_active": 7,
    "total_partners_graduated": 1,
    "geographic_coverage_counties": ["Nakuru", "Nairobi", "Kisii", "Meru", "Narok", "Kiambu", "Mombasa"],
    "total_beneficiaries_2025": 2987,
    "combined_annual_budget_usd": 156800,
    "weighted_safeguarding_compliance": "87%",
    "partners_in_active_capacity_build": 4,
    "average_weza_engagement_months": 18
  }
};
