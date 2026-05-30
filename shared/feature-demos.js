// The Care Fund — Feature Demos
//
// Each feature in features.js maps to a render function below that returns HTML for an
// inline mini-demo. Demos consume theme CSS variables (--color-accent, --color-surface,
// --font-display, --radius-card, etc.) so they re-skin with the gallery's A/B/C toggle.
//
// All shared helpers live up top. Demos are grouped to match features.js section order.

(function () {
  'use strict';

  // ─── SHARED HELPERS ───────────────────────────────────────────────
  const css = (s) => s.replace(/\s+/g, ' ').trim();
  const frame = (inner, opts = {}) => `
    <div class="demo-frame" style="
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-card);
      padding: ${opts.pad || '1rem'};
      overflow: hidden;
      ${opts.style || ''}
    ">${inner}</div>
  `;
  const phone = (content, opts = {}) => `
    <div style="
      background: #0F172A;
      border-radius: 1.25rem;
      padding: 0.5rem;
      max-width: ${opts.width || '220px'};
      margin: 0 auto;
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    ">
      <div style="
        background: var(--color-surface);
        color: var(--color-text);
        border-radius: 0.75rem;
        padding: 0.75rem;
        font-size: 0.7rem;
        min-height: ${opts.minHeight || '120px'};
      ">${content}</div>
    </div>
  `;
  const card = (content, opts = {}) => `
    <div style="
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-card);
      padding: ${opts.pad || '0.75rem'};
      ${opts.style || ''}
    ">${content}</div>
  `;
  const chip = (text, opts = {}) => `
    <span style="
      display: inline-block;
      padding: 0.15rem 0.55rem;
      background: ${opts.bg || 'var(--color-accent-soft)'};
      color: ${opts.fg || 'var(--color-accent)'};
      border-radius: var(--radius-chip);
      font-size: 0.65rem;
      font-weight: 600;
      ${opts.style || ''}
    ">${text}</span>
  `;
  const bar = (pct, label, opts = {}) => `
    <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.7rem;">
      ${label ? `<span style="width:${opts.labelWidth || '60px'};color:var(--color-text-mute)" class="mono">${label}</span>` : ''}
      <div style="flex:1;background:var(--color-accent-soft);height:6px;border-radius:999px;overflow:hidden;">
        <div style="width:${pct}%;height:100%;background:${opts.color || 'var(--color-accent)'};"></div>
      </div>
      ${opts.value ? `<span class="mono" style="font-size:0.65rem">${opts.value}</span>` : ''}
    </div>
  `;
  const kpi = (value, label, delta) => `
    <div style="border-left:2px solid var(--color-accent);padding-left:0.6rem;">
      <div class="display" style="font-size:1.5rem;font-weight:700;line-height:1;color:var(--color-text);">${value}</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);margin-top:0.2rem;">${label}</div>
      ${delta ? `<div class="mono" style="font-size:0.6rem;color:#16A34A;margin-top:0.1rem;">${delta}</div>` : ''}
    </div>
  `;
  const photo = (alt = 'partner scene', src = 'shared/photos/leader-women-under-tree.jpg', opts = {}) => `
    <img src="${src}" alt="${alt}" style="
      width:100%;
      ${opts.height ? 'height:' + opts.height + ';' : ''}
      object-fit:cover;
      border-radius: ${opts.radius || 'var(--radius-card)'};
      display:block;
    " loading="lazy" />
  `;
  const btn = (text, opts = {}) => `
    <button style="
      padding: ${opts.pad || '0.5rem 1rem'};
      background: ${opts.bg || 'var(--color-accent)'};
      color: ${opts.fg || 'white'};
      border: 1px solid ${opts.bg || 'var(--color-accent)'};
      border-radius: var(--radius-btn);
      font-weight: 600;
      font-size: ${opts.size || '0.75rem'};
      cursor: pointer;
      ${opts.style || ''}
    ">${text}</button>
  `;
  const quote = (text, author) => `
    <div class="display" style="font-style:italic;font-size:0.9rem;line-height:1.35;color:var(--color-text);margin-bottom:0.4rem;">"${text}"</div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);">— ${author}</div>
  `;

  // ─── DEMO REGISTRY ────────────────────────────────────────────────
  const D = {};

  // ═══ TRUST ════════════════════════════════════════════════════════
  D['trust-safeguarding-audit-date'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Per-partner badge states</div>
    <div style="display:flex;flex-direction:column;gap:0.4rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">
        <span>Wezesha CBO</span>
        ${chip('✓ Audit 2026-03', { bg: 'rgba(22,163,74,0.12)', fg: '#15803D' })}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">
        <span>MCK Mombasa</span>
        ${chip('✓ Audit 2026-02', { bg: 'rgba(22,163,74,0.12)', fg: '#15803D' })}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">
        <span>VCE Kenya</span>
        ${chip('⏱ in development', { bg: 'rgba(245,158,11,0.15)', fg: '#B45309' })}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">
        <span>Lenana CBO</span>
        ${chip('⚠ expired 2024-08', { bg: 'rgba(220,38,38,0.12)', fg: '#B91C1C' })}
      </div>
    </div>
  `);

  D['trust-weza-vouches-badge'] = () => frame(`
    <div style="display:flex;align-items:center;gap:0.75rem;">
      ${photo('leader', 'shared/photos/leader-woman-laughing.jpg', { height: '60px', radius: '999px' })}
      <div style="flex:1;">
        <div class="display" style="font-weight:600;">Wezesha CBO</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">Nakuru · women-led</div>
      </div>
      <div style="text-align:center;">
        <div style="display:inline-flex;align-items:center;gap:0.25rem;padding:0.35rem 0.6rem;background:var(--color-accent);color:white;border-radius:var(--radius-chip);font-weight:700;font-size:0.7rem;">
          ✓ Weza vouches
        </div>
      </div>
    </div>
  `, { pad: '0.7rem' });

  D['trust-phase-status'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Capacity-build phase ladder</div>
    <div style="display:flex;gap:0.25rem;align-items:center;font-size:0.65rem;">
      <div style="flex:1;text-align:center;padding:0.4rem 0.2rem;background:var(--color-accent-soft);border-radius:var(--radius-btn);color:var(--color-accent);font-weight:700;">P1 ●</div>
      <span style="color:var(--color-text-mute)">→</span>
      <div style="flex:1;text-align:center;padding:0.4rem 0.2rem;border:1px solid var(--color-border);border-radius:var(--radius-btn);color:var(--color-text-mute);">P2</div>
      <span style="color:var(--color-text-mute)">→</span>
      <div style="flex:1;text-align:center;padding:0.4rem 0.2rem;border:1px solid var(--color-border);border-radius:var(--radius-btn);color:var(--color-text-mute);">P3</div>
      <span style="color:var(--color-text-mute)">→</span>
      <div style="flex:1;text-align:center;padding:0.4rem 0.2rem;border:1px dashed #16A34A;border-radius:var(--radius-btn);color:#15803D;font-weight:600;">Grad</div>
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.5rem;line-height:1.3;">
      <strong>Wezesha CBO</strong> · currently in Phase 1 (Learning & Decision-Making). Entry: 2025-08.
    </div>
  `);

  D['trust-named-me-lead'] = () => frame(`
    <div style="display:flex;gap:0.75rem;align-items:center;">
      <div style="width:48px;height:48px;border-radius:999px;background:linear-gradient(135deg,#C9A78C 0%,#5C3A24 100%);flex-shrink:0;"></div>
      <div style="flex:1;">
        <div class="display" style="font-weight:700;font-size:0.85rem;">Dr. Phoebe Ouma</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">M&amp;E Lead · The Care Fund</div>
        <div style="font-size:0.6rem;margin-top:0.2rem;color:var(--color-text-mute);">PhD Dev Econ, UoN · MSc LSE · 12y sector</div>
      </div>
    </div>
    <div style="margin-top:0.6rem;padding-top:0.5rem;border-top:1px dashed var(--color-border);font-size:0.65rem;color:var(--color-text-mute);">
      Owns every outcome number on this site. Reachable directly.
    </div>
  `);

  D['trust-public-ledger'] = () => frame(`
    <div style="display:flex;justify-content:space-between;font-size:0.6rem;color:var(--color-text-mute);" class="mono">
      <span>PUBLIC LEDGER · last 4 disbursements</span><span>tcf.fund/ledger</span>
    </div>
    <div style="margin-top:0.4rem;font-size:0.7rem;">
      ${['2026-05-28 · Wezesha CBO · KES 85,000 · monthly grant',
        '2026-05-28 · MCK Mombasa · KES 185,000 · monthly grant',
        '2026-05-21 · Lenana CBO · KES 47,500 · half-month',
        '2026-05-14 · A Child\'s Hope · KES 145,000 · mentorship'].map(r => `
        <div style="padding:0.3rem 0;border-bottom:1px solid var(--color-border);font-family:var(--font-mono);font-size:0.65rem;">${r}</div>
      `).join('')}
    </div>
  `);

  D['trust-failures-disclosed'] = () => frame(`
    <div style="font-size:0.65rem;color:#B91C1C;font-weight:700;margin-bottom:0.5rem;letter-spacing:0.05em;" class="mono">⚠ FAILURES DISCLOSED · 2025</div>
    <div style="font-size:0.7rem;line-height:1.4;">
      <div style="padding:0.35rem 0;border-bottom:1px solid var(--color-border);">
        <strong>Partner X</strong> — failed safeguarding audit Aug 2025. Paused 8 months. Corrective plan attached. Re-audit pending.
      </div>
      <div style="padding:0.35rem 0;border-bottom:1px solid var(--color-border);">
        <strong>Q3 forecast</strong> — overshot $42K budget. Cause: FX. Reallocated from reserves.
      </div>
      <div style="padding:0.35rem 0;">
        <strong>Mentorship pilot</strong> — closed Nov 2025. Did not improve Phase 1 graduation. Resources redirected.
      </div>
    </div>
  `);

  D['trust-giveradar-integration'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Third-party integrity signal</div>
    <div style="display:flex;align-items:center;gap:0.75rem;padding:0.5rem;background:var(--color-accent-soft);border-radius:var(--radius-card);">
      <div style="text-align:center;">
        <div class="display" style="font-size:1.8rem;font-weight:700;line-height:1;color:var(--color-accent);">87</div>
        <div style="font-size:0.55rem;letter-spacing:0.1em;color:var(--color-text-mute);" class="mono">/100</div>
      </div>
      <div style="flex:1;font-size:0.7rem;">
        <div style="font-weight:700;">GiveRadar integrity score</div>
        <div style="color:var(--color-text-mute);font-size:0.65rem;">Independent · PBO Authority data · refreshed monthly</div>
      </div>
    </div>
  `);

  D['trust-4-beacon-scoring'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.6rem;" class="mono">Weza 4-beacon score · Wezesha CBO</div>
    <div style="display:flex;flex-direction:column;gap:0.45rem;">
      ${bar(82, 'Capacity', { value: '82%' })}
      ${bar(91, 'M&E', { value: '91%' })}
      ${bar(95, 'Safeguard', { value: '95%' })}
      ${bar(74, 'Governance', { value: '74%' })}
    </div>
  `);

  D['trust-downloadable-financials'] = () => frame(`
    <div style="display:flex;align-items:center;gap:0.75rem;">
      <div style="width:42px;height:54px;background:var(--color-accent-soft);border-radius:0.25rem;display:flex;align-items:center;justify-content:center;font-size:0.65rem;color:var(--color-accent);font-weight:700;">PDF</div>
      <div style="flex:1;font-size:0.75rem;">
        <div style="font-weight:600;">Wezesha CBO · 2024 audit</div>
        <div style="font-size:0.6rem;color:var(--color-text-mute);" class="mono">Nguni &amp; Associates · 18pp · 1.4MB</div>
      </div>
      ${btn('Download', { size: '0.7rem', pad: '0.4rem 0.8rem' })}
    </div>
  `);

  D['trust-failed-audit-cohort'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;letter-spacing:0.05em;" class="mono">⏸ CURRENTLY PAUSED · 2 of 7 partners</div>
    <div style="font-size:0.7rem;">
      <div style="padding:0.4rem 0;border-bottom:1px solid var(--color-border);">
        <div style="display:flex;justify-content:space-between;">
          <strong>Partner X</strong>
          <span style="color:#B45309;font-size:0.6rem;" class="mono">paused 2025-08</span>
        </div>
        <div style="color:var(--color-text-mute);font-size:0.65rem;">Safeguarding officer departed. Corrective: hire + retrain. Re-audit Q3.</div>
      </div>
      <div style="padding:0.4rem 0;">
        <div style="display:flex;justify-content:space-between;">
          <strong>Partner Y</strong>
          <span style="color:#B45309;font-size:0.6rem;" class="mono">paused 2026-01</span>
        </div>
        <div style="color:var(--color-text-mute);font-size:0.65rem;">Founder leave-of-absence. Resuming Q2.</div>
      </div>
    </div>
  `);

  D['trust-county-coordinator-endorsement'] = () => frame(`
    <div style="display:flex;gap:0.75rem;align-items:center;padding:0.5rem;background:var(--color-accent-soft);border-radius:var(--radius-card);">
      <div style="font-size:1.5rem;">🏛️</div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:0.75rem;">County endorsement on file</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">Mr. Pilot Khaemba · County Coordinator of Children's Services, Nakuru · 2025-11-04</div>
      </div>
    </div>
  `);

  D['trust-live-me-feed'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;display:flex;justify-content:space-between;" class="mono">
      <span>● LIVE · partner-authored</span><span>last: 14 min ago</span>
    </div>
    <div style="font-size:0.7rem;display:flex;flex-direction:column;gap:0.5rem;">
      <div style="padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div class="display" style="font-style:italic;">"Three children went home this week. Mama Otieno is back to her sewing."</div>
        <div style="color:var(--color-text-mute);font-size:0.6rem;margin-top:0.3rem;">Caroline Wangui · Wezesha · 2h ago</div>
      </div>
      <div style="padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div class="display" style="font-style:italic;">"New cohort of 12 girls enrolled in boarding for Term 2."</div>
        <div style="color:var(--color-text-mute);font-size:0.6rem;margin-top:0.3rem;">Sankale · Lenana · yesterday</div>
      </div>
    </div>
  `);

  // ═══ STORYTELLING ═════════════════════════════════════════════════
  D['story-leader-portrait'] = () => frame(`
    <div style="display:grid;grid-template-columns:80px 1fr;gap:0.75rem;align-items:center;">
      ${photo('Caroline Wangui', 'shared/photos/leader-woman-laughing.jpg', { height: '100px' })}
      <div>
        <div class="display" style="font-weight:700;font-size:0.95rem;">Caroline Wangui</div>
        <div style="font-size:0.7rem;color:var(--color-accent);margin-bottom:0.3rem;">Executive Director · Wezesha CBO</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">Nakuru · since 2014</div>
      </div>
    </div>
  `);

  D['story-verbatim-quote'] = () => frame(`
    ${quote("We don't rescue families. We walk with them until they don't need us anymore.", "Caroline Wangui, Wezesha CBO")}
    <div style="margin-top:0.5rem;padding-top:0.4rem;border-top:1px dashed var(--color-border);font-size:0.6rem;color:var(--color-text-mute);">Spec rule: verbatim only. Never paraphrased.</div>
  `);

  D['story-hook-paragraph'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.3rem;" class="mono">STORY HOOK · 1 sentence</div>
    <div class="display" style="font-size:1.1rem;line-height:1.3;font-weight:500;">
      Started by a circle of mothers who refused to watch another child go hungry on their street.
    </div>
  `);

  D['story-transparency-receipt'] = () => frame(`
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-bottom:0.3rem;" class="mono">RECEIPT · TCF-2026-05-A87C42 · 30 days after gift</div>
    ${photo('Wezesha field scene', 'shared/photos/scene-case-management.jpg', { height: '90px' })}
    <div style="margin-top:0.5rem;font-size:0.7rem;line-height:1.4;">
      Your <strong>KES 1,000</strong> bought <strong>1 week</strong> of family case management for the Otieno household, Nakuru West.
    </div>
    <div class="display" style="font-style:italic;font-size:0.75rem;margin-top:0.4rem;color:var(--color-text);">"Mama Otieno is back to her seamstress work."</div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);">— Caroline Wangui, Wezesha</div>
  `, { pad: '0.6rem' });

  D['story-mercy-heart-graduation'] = () => frame(`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;">
      ${photo('cohort outdoors', 'shared/photos/cohort-outdoor-graduation.jpg', { height: '120px' })}
      <div>
        <div style="font-size:0.6rem;color:var(--color-accent);font-weight:700;letter-spacing:0.05em;margin-bottom:0.3rem;" class="mono">GRADUATED · 2025</div>
        <div class="display" style="font-size:0.95rem;font-weight:600;line-height:1.2;margin-bottom:0.4rem;">"Closure is not failure."</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">Mercy Heart · Meru · 14 years · 167 reunified</div>
      </div>
    </div>
  `);

  D['story-whatsapp-voice-notes'] = () => frame(`
    <div style="background:#075E54;padding:0.6rem;border-radius:0.75rem;">
      <div style="background:#DCF8C6;padding:0.5rem 0.7rem;border-radius:0.5rem;font-size:0.7rem;color:#0F172A;display:flex;align-items:center;gap:0.5rem;">
        <span style="font-size:1.1rem;">▶</span>
        <div style="flex:1;">
          <div style="height:3px;background:linear-gradient(90deg,#25D366 30%,#999 30%);border-radius:999px;"></div>
          <div style="font-size:0.55rem;color:#666;margin-top:0.25rem;display:flex;justify-content:space-between;">
            <span>Caroline Wangui</span><span>0:42 / 1:14</span>
          </div>
        </div>
        <span style="font-size:0.9rem;">🎙️</span>
      </div>
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;text-align:center;">Quarterly · opt-in · in Swahili or English</div>
  `);

  D['story-behind-the-receipt-video'] = () => frame(`
    <div style="position:relative;border-radius:var(--radius-card);overflow:hidden;background:#0F172A;">
      ${photo('partner scene', 'shared/photos/scene-counseling-circle.jpg', { height: '120px', radius: '0' })}
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.3);">
        <div style="width:48px;height:48px;background:white;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;">▶</div>
      </div>
      <div style="position:absolute;bottom:0.5rem;left:0.5rem;color:white;font-size:0.6rem;background:rgba(0,0,0,0.5);padding:0.15rem 0.4rem;border-radius:0.25rem;" class="mono">0:58</div>
    </div>
    <div style="font-size:0.65rem;margin-top:0.4rem;">"What May looked like at MCK Mombasa" — Rev. Esther Ndeti</div>
  `);

  D['story-letter-from-leader'] = () => frame(`
    <div style="font-size:0.6rem;color:var(--color-accent);letter-spacing:0.05em;margin-bottom:0.3rem;" class="mono">ANNUAL LETTER · 2025</div>
    <div class="display" style="font-size:1rem;line-height:1.4;font-weight:500;color:var(--color-text);">
      "This year we said no to two grants. One of them we needed; one of them we did not.
      The first refusal cost us six months of payroll uncertainty…"
    </div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-top:0.4rem;">— Beth Kagwiria · 8 min read · ↓ PDF</div>
  `);

  D['story-reader-mode-long-form'] = () => frame(`
    <div style="background:var(--color-surface);padding:1rem;border-radius:var(--radius-card);max-width:280px;margin:0 auto;">
      <div style="font-size:0.55rem;color:var(--color-text-mute);letter-spacing:0.1em;" class="mono">A PROFILE</div>
      <div class="display" style="font-size:1.15rem;line-height:1.2;font-weight:600;margin:0.3rem 0;">The morning Caroline turned down the grant.</div>
      <div style="font-size:0.7rem;line-height:1.5;color:var(--color-text);">
        For nearly two years Wezesha had been operating from a one-room office above a hardware shop in Nakuru West.
        Then in March the offer came…
      </div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;text-align:right;">2,800 words · 14 min</div>
    </div>
  `);

  D['story-day-in-the-life'] = () => frame(`
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.3rem;">
      ${photo('m', 'shared/photos/workshop-care-pool.jpg', { height: '60px' })}
      ${photo('a', 'shared/photos/leader-presenting.jpg', { height: '60px' })}
      ${photo('e', 'shared/photos/scene-community-meeting.jpg', { height: '60px' })}
    </div>
    <div style="margin-top:0.4rem;font-size:0.7rem;">
      <strong class="display">Monday at Wezesha</strong> · a photo essay
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.2rem;">6:30am — 7:15pm · 14 frames</div>
    </div>
  `);

  // ═══ DISCOVERY ════════════════════════════════════════════════════
  D['discovery-filter-county'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Filter by county</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
      ${['Nakuru', 'Nairobi', 'Mombasa', 'Kisii', 'Meru', 'Narok', 'Kiambu'].map((c,i) =>
        chip(c, i === 0 ? {} : { bg: 'var(--color-surface)', fg: 'var(--color-text-mute)', style: 'border:1px solid var(--color-border)' })
      ).join('')}
    </div>
  `);

  D['discovery-filter-sector'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Filter by sector</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
      ${['Child welfare', 'Girls\' education', 'Early childhood', 'Livelihoods', 'Sport-for-dev'].map((c, i) =>
        chip(c, i < 2 ? {} : { bg: 'var(--color-surface)', fg: 'var(--color-text-mute)', style: 'border:1px solid var(--color-border)' })
      ).join('')}
    </div>
    <div style="margin-top:0.5rem;font-size:0.65rem;color:var(--color-text-mute);">3 partners match the 2 selected sectors</div>
  `);

  D['discovery-pooled-funds'] = () => frame(`
    <div style="display:flex;flex-direction:column;gap:0.5rem;">
      ${card(`
        <div style="font-size:0.55rem;color:var(--color-accent);letter-spacing:0.1em;font-weight:700;" class="mono">TCF · CW</div>
        <div class="display" style="font-weight:600;font-size:0.85rem;">Child Welfare Portfolio</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">5 partners · $112K · min $25K</div>
      `, { pad: '0.6rem' })}
      ${card(`
        <div style="font-size:0.55rem;color:var(--color-accent);letter-spacing:0.1em;font-weight:700;" class="mono">TCF · AG</div>
        <div class="display" style="font-weight:600;font-size:0.85rem;">Adolescent Girls Fund</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">3 partners · $46K · min $25K</div>
      `, { pad: '0.6rem' })}
    </div>
  `);

  D['discovery-editorial-picks'] = () => frame(`
    <div style="display:flex;gap:0.6rem;align-items:center;">
      ${photo('VCE Kenya', 'shared/photos/scene-community-meeting.jpg', { height: '80px' })}
      <div style="flex:1;">
        <div style="font-size:0.55rem;color:var(--color-accent);font-weight:700;letter-spacing:0.1em;" class="mono">⭐ MAY EDITORIAL PICK</div>
        <div class="display" style="font-weight:600;font-size:0.85rem;margin:0.2rem 0;">VCE Kenya, Kisii</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);line-height:1.3;">"They've quietly hit 82% milestone-on-track for kids under 5. We're highlighting them this month because it's working and nobody's said so."</div>
      </div>
    </div>
  `);

  D['discovery-recently-funded'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;display:flex;justify-content:space-between;" class="mono">
      <span>● RECENTLY FUNDED</span><span>live</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.7rem;">
      <div style="padding:0.35rem 0;border-bottom:1px solid var(--color-border);">A donor in <strong>Mombasa</strong> backed <strong>Wezesha CBO</strong> · KES 1,000/mo · 2 min ago</div>
      <div style="padding:0.35rem 0;border-bottom:1px solid var(--color-border);">A donor in <strong>London</strong> backed <strong>Lenana CBO</strong> · £25/mo · 14 min ago</div>
      <div style="padding:0.35rem 0;">A donor in <strong>Atlanta</strong> backed <strong>MCK Mombasa</strong> · $50/mo · 38 min ago</div>
    </div>
  `);

  D['discovery-side-by-side-compare'] = () => frame(`
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.4rem;font-size:0.65rem;">
      <div style="font-weight:600;color:var(--color-text-mute);"></div>
      <div style="font-weight:700;">Wezesha</div>
      <div style="font-weight:700;">VCE</div>
      <div style="color:var(--color-text-mute);">Phase</div><div>P1</div><div>P1</div>
      <div style="color:var(--color-text-mute);">County</div><div>Nakuru</div><div>Kisii</div>
      <div style="color:var(--color-text-mute);">Beneficiaries</div><div class="mono">412</div><div class="mono">287</div>
      <div style="color:var(--color-text-mute);">Annual</div><div class="mono">$14.2K</div><div class="mono">$10.8K</div>
      <div style="color:var(--color-text-mute);">Safeguard</div><div style="color:#15803D">✓</div><div style="color:#B45309">○</div>
    </div>
  `);

  D['discovery-surprise-me'] = () => frame(`
    <div style="text-align:center;">
      <div style="font-size:2.5rem;line-height:1;margin-bottom:0.4rem;">🎲</div>
      <div class="display" style="font-weight:600;font-size:0.95rem;margin-bottom:0.3rem;">Surprise me</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.6rem;">Weighted toward partners with smaller donor bases</div>
      ${btn('Pick a partner →', { pad: '0.5rem 1rem' })}
    </div>
  `);

  D['discovery-more-like-this'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">Because you back Wezesha CBO</div>
    <div style="display:flex;gap:0.4rem;">
      ${[
        ['Lenana CBO', 'Narok', 'shared/photos/leader-at-cbo-gate.jpg'],
        ['VCE Kenya', 'Kisii', 'shared/photos/scene-community-meeting.jpg']
      ].map(([n, c, p]) => `
        <div style="flex:1;">
          ${photo(n, p, { height: '60px' })}
          <div style="font-size:0.7rem;font-weight:600;margin-top:0.25rem;">${n}</div>
          <div style="font-size:0.6rem;color:var(--color-text-mute);">${c}</div>
        </div>
      `).join('')}
    </div>
  `);

  D['discovery-map-first-browse'] = () => frame(`
    <svg viewBox="0 0 200 130" style="width:100%;height:130px;background:var(--color-accent-soft);border-radius:var(--radius-card);">
      <path d="M30,30 L170,25 L180,60 L165,100 L130,110 L70,108 L35,90 Z" fill="none" stroke="var(--color-accent)" stroke-width="1.5" opacity="0.4"/>
      <circle cx="80" cy="55" r="5" fill="var(--color-accent)"/>
      <circle cx="120" cy="50" r="5" fill="var(--color-accent)"/>
      <circle cx="60" cy="80" r="5" fill="var(--color-accent)"/>
      <circle cx="100" cy="75" r="5" fill="var(--color-accent)"/>
      <circle cx="140" cy="80" r="5" fill="var(--color-accent)"/>
      <circle cx="155" cy="95" r="5" fill="var(--color-accent)"/>
      <circle cx="90" cy="100" r="5" fill="var(--color-accent)"/>
      <text x="100" y="125" text-anchor="middle" font-size="6" fill="var(--color-text-mute)" font-family="monospace">7 partners · 7 counties · click any</text>
    </svg>
  `);

  D['discovery-vetting-tier-badge'] = () => frame(`
    <div style="display:flex;flex-direction:column;gap:0.4rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.75rem;">Wezesha CBO</span>
        ${chip('🏅 Capacity-Built Partner', { bg: 'rgba(22,163,74,0.12)', fg: '#15803D' })}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.75rem;">VCE Kenya</span>
        ${chip('🥈 Track Record', { bg: 'rgba(59,130,246,0.12)', fg: '#1D4ED8' })}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.75rem;">New Hope CBO</span>
        ${chip('🥉 Verified', { bg: 'var(--color-accent-soft)', fg: 'var(--color-text-mute)' })}
      </div>
    </div>
  `);

  // ═══ CONVERSION ═══════════════════════════════════════════════════
  D['conv-mpesa-stk'] = () => frame(phone(`
    <div style="text-align:center;">
      <div style="font-size:1.5rem;margin-bottom:0.3rem;">📲</div>
      <div style="font-weight:700;font-size:0.75rem;">M-PESA</div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin:0.3rem 0;">Pay Bill to The Care Fund?</div>
      <div style="background:var(--color-bg);padding:0.4rem;border-radius:0.4rem;margin:0.4rem 0;font-size:0.7rem;">
        <div>Wezesha CBO</div>
        <div class="display" style="font-weight:700;font-size:0.95rem;">KES 1,000</div>
      </div>
      <div style="display:flex;gap:0.3rem;">
        <button style="flex:1;background:var(--color-accent);color:white;border:none;padding:0.35rem;border-radius:0.3rem;font-size:0.65rem;font-weight:600;">Enter PIN</button>
        <button style="flex:1;background:#E2E8F0;color:var(--color-text);border:none;padding:0.35rem;border-radius:0.3rem;font-size:0.65rem;">Cancel</button>
      </div>
    </div>
  `, { width: '160px' }));

  D['conv-phone-as-identity'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;letter-spacing:0.05em;" class="mono">MPESA NUMBER</div>
    <div style="display:flex;gap:0.4rem;margin-bottom:0.6rem;">
      <div style="background:var(--color-accent-soft);color:var(--color-accent);padding:0.5rem;border-radius:var(--radius-btn);font-weight:600;font-size:0.75rem;" class="mono">+254</div>
      <input value="722 345 678" style="flex:1;padding:0.5rem;border:1px solid var(--color-border);border-radius:var(--radius-btn);font-family:var(--font-mono);font-size:0.75rem;background:var(--color-surface);color:var(--color-text);" />
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);">No password. No email. We text you to confirm.</div>
  `);

  D['conv-monthly-default'] = () => frame(`
    <div style="display:flex;gap:0.3rem;margin-bottom:0.6rem;">
      <button style="flex:1;padding:0.5rem;background:var(--color-accent);color:white;border:none;border-radius:var(--radius-btn);font-weight:700;font-size:0.75rem;">Monthly</button>
      <button style="flex:1;padding:0.5rem;background:var(--color-surface);color:var(--color-text);border:1px solid var(--color-border);border-radius:var(--radius-btn);font-size:0.75rem;">One-time</button>
    </div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);">Recurring is the default. The product isn't built for one-shot impulses.</div>
  `);

  D['conv-preset-amounts'] = () => frame(`
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.3rem;margin-bottom:0.5rem;">
      ${['KES 500', 'KES 1,000', 'KES 2,500', 'Custom'].map((a,i) =>
        i === 1 ? `<button style="padding:0.5rem;background:var(--color-accent);color:white;border:none;border-radius:var(--radius-btn);font-weight:700;font-size:0.7rem;">${a}</button>` :
                  `<button style="padding:0.5rem;border:1px solid var(--color-border);background:var(--color-surface);color:var(--color-text);border-radius:var(--radius-btn);font-size:0.7rem;">${a}</button>`
      ).join('')}
    </div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);font-style:italic;">KES 1,000/mo ≈ 1 week of family case management</div>
  `);

  D['conv-build-your-portfolio'] = () => {
    const id = 'pf-' + Math.random().toString(36).slice(2,8);
    return frame(`
      <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">Allocate to 3 partners · drag to compose</div>
      <div style="display:flex;flex-direction:column;gap:0.4rem;font-size:0.65rem;" id="${id}-rows"></div>
      <div style="margin-top:0.5rem;padding-top:0.4rem;border-top:1px dashed var(--color-border);display:flex;justify-content:space-between;font-size:0.75rem;">
        <span style="color:var(--color-text-mute);">Total</span>
        <span class="mono" style="font-weight:700;" id="${id}-total">$0</span>
      </div>
      <script>
      (function(){
        const rows = [['Wezesha',14200],['VCE Kenya',10800],['Lenana',15600]];
        const c = document.getElementById('${id}-rows');
        c.innerHTML = rows.map((r,i)=>'<div style="display:flex;gap:0.4rem;align-items:center"><span style="width:55px">'+r[0]+'</span><input type="range" min="0" max="'+r[1]+'" value="'+Math.round(r[1]*0.4)+'" data-id="${id}" style="flex:1"/><span class="mono" id="${id}-v'+i+'" style="width:45px;text-align:right">$'+Math.round(r[1]*0.4).toLocaleString()+'</span></div>').join('');
        function recalc(){
          let t=0; c.querySelectorAll('input').forEach((inp,i)=>{const v=+inp.value;t+=v;document.getElementById('${id}-v'+i).textContent='$'+v.toLocaleString();});
          document.getElementById('${id}-total').textContent='$'+t.toLocaleString();
        }
        c.querySelectorAll('input').forEach(i=>i.addEventListener('input',recalc));
        recalc();
      })();
      </script>
    `);
  };

  D['conv-allocation-minimums'] = () => frame(`
    <div style="text-align:center;padding:0.5rem;background:var(--color-accent-soft);border-radius:var(--radius-card);">
      <div style="font-size:0.6rem;letter-spacing:0.1em;color:var(--color-text-mute);" class="mono">MINIMUM ALLOCATION</div>
      <div class="display" style="font-size:2rem;font-weight:700;color:var(--color-accent);">$25,000</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);">single grantee or pooled fund · annual</div>
    </div>
  `);

  D['conv-paybill-fallback'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;letter-spacing:0.05em;" class="mono">PAY VIA MPESA MANUALLY</div>
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);font-family:var(--font-mono);font-size:0.75rem;">
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;border-bottom:1px solid var(--color-border);">
        <span style="color:var(--color-text-mute)">Paybill</span><span style="font-weight:700">891300</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;border-bottom:1px solid var(--color-border);">
        <span style="color:var(--color-text-mute)">Account</span><span style="font-weight:700">WEZESHA-2026</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;">
        <span style="color:var(--color-text-mute)">Amount</span><span style="font-weight:700">KES — your choice</span>
      </div>
    </div>
  `);

  D['conv-pesalink-bank-rail'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">BANK FALLBACK · Pesalink</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
      ${['KCB', 'Equity', 'Co-op', 'NCBA', 'Stanbic', 'Family Bank'].map(b =>
        chip(b, { bg: 'var(--color-surface)', fg: 'var(--color-text)', style: 'border:1px solid var(--color-border)' })
      ).join('')}
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;">Instant settlement · &lt;45 sec · max KES 999,999</div>
  `);

  D['conv-ussd-path'] = () => frame(phone(`
    <div style="font-family:var(--font-mono);text-align:center;font-size:0.85rem;background:#0F172A;color:#65EAFC;padding:0.7rem;border-radius:0.4rem;">
      <div style="margin-bottom:0.4rem;">*483*57#</div>
      <div style="text-align:left;font-size:0.65rem;line-height:1.5;">
        1. Pick partner<br>
        2. Enter amount<br>
        3. Confirm<br>
        <span style="color:#86EFAC">→ KES 1,000 to Wezesha</span>
      </div>
    </div>
  `, { width: '180px', minHeight: '100px' }));

  D['conv-round-up-giving'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">ROUND-UP · this week</div>
    <div style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.7rem;" class="mono">
      <div style="display:flex;justify-content:space-between;"><span>Naivas · KES 487</span><span style="color:#16A34A;">→ +13</span></div>
      <div style="display:flex;justify-content:space-between;"><span>Bolt · KES 245</span><span style="color:#16A34A;">→ +5</span></div>
      <div style="display:flex;justify-content:space-between;"><span>Java House · KES 870</span><span style="color:#16A34A;">→ +30</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:0.3rem;border-top:1px dashed var(--color-border);font-weight:700;">
        <span>Donated this week</span><span style="color:var(--color-accent);">KES 48</span>
      </div>
    </div>
  `);

  D['conv-stock-donations'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">APPRECIATED STOCK</div>
    <div style="background:var(--color-bg);padding:0.5rem;border-radius:var(--radius-card);font-size:0.7rem;">
      <div style="display:flex;justify-content:space-between;"><span>NVDA · 50 shares</span><span class="mono">$8,400</span></div>
      <div style="display:flex;justify-content:space-between;color:var(--color-text-mute);font-size:0.6rem;"><span>Avoided capital gains</span><span class="mono">~$1,260</span></div>
    </div>
    <div style="font-size:0.65rem;margin-top:0.4rem;color:#16A34A;font-weight:600;">📈 You give $8,400. We receive $8,400.</div>
  `);

  D['conv-crypto-donations'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">CRYPTO</div>
    <div style="display:flex;flex-direction:column;gap:0.3rem;">
      ${['USDC', 'BTC', 'ETH'].map(c => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.4rem;background:var(--color-bg);border-radius:var(--radius-card);font-size:0.75rem;">
          <span class="mono" style="font-weight:600">${c}</span>
          <span class="mono" style="font-size:0.6rem;color:var(--color-text-mute);">via The Giving Block</span>
        </div>
      `).join('')}
    </div>
  `);

  D['conv-auto-increase'] = () => frame(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
      <span style="font-size:0.7rem;">Auto-increase 5% annually</span>
      <div style="width:34px;height:18px;background:var(--color-accent);border-radius:999px;position:relative;">
        <div style="width:14px;height:14px;background:white;border-radius:999px;position:absolute;right:2px;top:2px;"></div>
      </div>
    </div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);font-family:var(--font-mono);">
      2026 → KES 1,000<br>
      2027 → KES 1,050<br>
      2028 → KES 1,103<br>
      <span style="color:var(--color-text);font-style:italic;">— notified before each step</span>
    </div>
  `);

  // ═══ RETENTION ════════════════════════════════════════════════════
  D['retention-sms-stop'] = () => frame(phone(`
    <div style="background:#E5E7EB;padding:0.4rem;border-radius:0.4rem;margin-bottom:0.3rem;font-size:0.6rem;color:#374151;line-height:1.3;">
      Your KES 1,000 to Wezesha was sent. <br>Reply <b>STOP</b> anytime to pause.
    </div>
    <div style="background:#3B82F6;color:white;padding:0.4rem;border-radius:0.4rem;margin-left:1rem;font-size:0.6rem;text-align:right;font-family:var(--font-mono);">STOP</div>
    <div style="background:#E5E7EB;padding:0.4rem;border-radius:0.4rem;margin-top:0.3rem;font-size:0.6rem;color:#374151;line-height:1.3;">
      Paused. Reply <b>RESUME</b> to restart. Thank you 💚
    </div>
  `, { width: '180px' }));

  D['retention-quarterly-reports'] = () => frame(`
    <div style="display:flex;gap:0.5rem;align-items:center;">
      <div style="width:48px;height:60px;background:var(--color-accent);color:white;border-radius:0.25rem;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:0.55rem;font-weight:700;">
        <div>Q1</div><div>2026</div>
      </div>
      <div style="flex:1;font-size:0.7rem;">
        <div class="display" style="font-weight:700;">The Care Fund — Quarterly</div>
        <div style="color:var(--color-text-mute);font-size:0.6rem;" class="mono">8-12pp · principal-ready · co-brand</div>
        <div style="margin-top:0.25rem;font-size:0.6rem;">P.1 Exec summary · P.2-4 KPI delta · P.5-7 partner spotlights · P.8 risk log · P.9 financial</div>
      </div>
    </div>
  `);

  D['retention-sample-report'] = () => frame(`
    <div style="text-align:center;padding:0.7rem;">
      <div style="display:inline-block;width:80px;height:100px;background:linear-gradient(135deg,var(--color-accent) 0%,var(--color-border-strong) 100%);color:white;border-radius:0.25rem;display:flex;align-items:end;padding:0.4rem;font-size:0.55rem;font-weight:700;">
        <div style="text-align:left;">Sample<br>Q1 2026<br>Report</div>
      </div>
      <div style="margin-top:0.5rem;font-size:0.7rem;">
        ${btn('↓ Download PDF · no email', { size: '0.7rem' })}
      </div>
    </div>
  `);

  D['retention-pause-and-redirect'] = () => frame(`
    <div style="font-size:0.7rem;margin-bottom:0.4rem;">You're pausing <strong>Wezesha CBO</strong>.</div>
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);">
      <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;">Want to redirect instead?</div>
      <div style="display:flex;gap:0.3rem;">
        <button style="flex:1;padding:0.4rem;border:1px solid var(--color-border);background:var(--color-surface);color:var(--color-text);border-radius:var(--radius-btn);font-size:0.65rem;">→ Lenana CBO</button>
        <button style="flex:1;padding:0.4rem;border:1px solid var(--color-border);background:var(--color-surface);color:var(--color-text);border-radius:var(--radius-btn);font-size:0.65rem;">→ VCE Kenya</button>
      </div>
      <button style="margin-top:0.3rem;width:100%;padding:0.35rem;background:none;color:var(--color-text-mute);border:none;font-size:0.6rem;text-decoration:underline;">No, just pause</button>
    </div>
  `);

  D['retention-year-end-recap'] = () => frame(`
    <div style="background:linear-gradient(135deg,#A14535 0%,#2D3A2E 100%);color:white;padding:0.8rem;border-radius:var(--radius-card);text-align:center;">
      <div style="font-size:0.55rem;letter-spacing:0.15em;opacity:0.8;" class="mono">YOUR YEAR IN GIVING · 2025</div>
      <div class="display" style="font-size:1.4rem;font-weight:700;margin:0.3rem 0;line-height:1.1;">3 CBOs.<br>2 counties.<br>12 months running.</div>
      <div style="font-size:0.65rem;opacity:0.85;margin-top:0.4rem;">— share your card →</div>
    </div>
  `);

  D['retention-streaks'] = () => frame(`
    <div style="text-align:center;padding:0.7rem;">
      <div style="font-size:2.5rem;line-height:1;">🔥</div>
      <div class="display" style="font-size:1.5rem;font-weight:700;color:var(--color-accent);">18</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);">months of consistent giving</div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.3rem;font-style:italic;">badge optional · opt-in display</div>
    </div>
  `);

  D['retention-whatsapp-receipts'] = () => frame(`
    <div style="background:#ECE5DD;padding:0.5rem;border-radius:0.5rem;">
      <div style="background:#DCF8C6;padding:0.5rem;border-radius:0.5rem;font-size:0.65rem;color:#0F172A;">
        <strong>The Care Fund</strong><br>
        Receipt: Your KES 1,000 to Wezesha CBO was sent. 🙏<br>
        <span style="font-size:0.55rem;color:#666;">10:42</span>
      </div>
      <div style="background:#DCF8C6;padding:0.5rem;border-radius:0.5rem;margin-top:0.3rem;font-size:0.65rem;color:#0F172A;">
        📷 Photo update from Caroline. <span style="color:#075E54;text-decoration:underline">View →</span>
        <div style="font-size:0.55rem;color:#666;margin-top:0.2rem;">28 days later</div>
      </div>
    </div>
  `);

  D['retention-audio-report'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);display:flex;gap:0.6rem;align-items:center;">
      <div style="width:42px;height:42px;background:var(--color-accent);color:white;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;">▶</div>
      <div style="flex:1;">
        <div class="display" style="font-weight:600;font-size:0.8rem;">Q1 2026 — Portfolio review</div>
        <div style="font-size:0.6rem;color:var(--color-text-mute);" class="mono">14:32 · private podcast feed</div>
        <div style="height:3px;background:var(--color-accent-soft);border-radius:999px;margin-top:0.3rem;overflow:hidden;">
          <div style="width:35%;height:100%;background:var(--color-accent);"></div>
        </div>
      </div>
    </div>
  `);

  // ═══ PORTFOLIO ════════════════════════════════════════════════════
  D['portfolio-live-dashboard'] = () => frame(`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
      ${kpi('7', 'partners')}
      ${kpi('2,987', 'beneficiaries', '+412 vs Q4')}
      ${kpi('$157K', 'annual budget')}
      ${kpi('87%', 'SG compliance')}
    </div>
    <div style="font-size:0.55rem;text-align:right;margin-top:0.4rem;color:var(--color-text-mute);" class="mono">refreshed 09:14 EAT · live</div>
  `);

  D['portfolio-graduation-rate'] = () => frame(`
    <div style="text-align:center;padding:0.5rem;">
      <div style="font-size:0.55rem;color:var(--color-accent);letter-spacing:0.15em;" class="mono">HEADLINE KPI</div>
      <div class="display" style="font-size:2.5rem;font-weight:700;line-height:1;color:var(--color-text);">12.5<span style="font-size:1.3rem;">%</span></div>
      <div style="font-size:0.7rem;color:var(--color-text-mute);">graduated · target <strong>30%</strong> by 2033</div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);font-style:italic;margin-top:0.4rem;">No competitor publishes this metric.</div>
    </div>
  `);

  D['portfolio-geo-sector-spread'] = () => frame(`
    <div style="font-size:0.55rem;color:var(--color-text-mute);margin-bottom:0.3rem;letter-spacing:0.1em;" class="mono">GEOGRAPHIC SPREAD</div>
    <div style="display:flex;flex-direction:column;gap:0.25rem;">
      ${bar(28, 'Rift Valley', { value: '2' })}
      ${bar(28, 'Nairobi', { value: '2' })}
      ${bar(14, 'Coast', { value: '1' })}
      ${bar(14, 'Eastern', { value: '1' })}
      ${bar(14, 'Western', { value: '1' })}
    </div>
  `);

  D['portfolio-diligence-pack'] = () => frame(`
    <div style="display:flex;gap:0.6rem;align-items:center;">
      <div style="width:42px;height:54px;background:var(--color-text);color:var(--color-bg);border-radius:0.2rem;display:flex;align-items:center;justify-content:center;font-size:0.55rem;font-weight:700;">38pp</div>
      <div style="flex:1;font-size:0.7rem;">
        <div style="font-weight:700;">Diligence pack</div>
        <div style="color:var(--color-text-mute);font-size:0.6rem;" class="mono">Fund structure · M&amp;E · safeguarding · financials · ToC · case studies</div>
        <div style="font-size:0.6rem;color:#16A34A;margin-top:0.2rem;">✓ open access · no email gate</div>
      </div>
    </div>
  `);

  D['portfolio-cobranded-reporting'] = () => frame(`
    <div style="display:flex;gap:0.4rem;">
      ${['TCF', 'Co-brand', 'White-label'].map((l, i) => `
        <div style="flex:1;text-align:center;border:1px solid ${i === 1 ? 'var(--color-accent)' : 'var(--color-border)'};padding:0.4rem 0.2rem;border-radius:var(--radius-btn);background:${i === 1 ? 'var(--color-accent-soft)' : 'var(--color-surface)'};">
          <div style="font-size:0.7rem;font-weight:600;">${l}</div>
        </div>
      `).join('')}
    </div>
    <div style="margin-top:0.5rem;font-size:0.6rem;color:var(--color-text-mute);text-align:center;">Your branding on every quarterly report.</div>
  `);

  D['portfolio-risk-slider'] = () => {
    const id = 'rs-' + Math.random().toString(36).slice(2,8);
    return frame(`
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">Conservative ← → Higher-risk</div>
      <input id="${id}" type="range" min="0" max="100" value="40" style="width:100%"/>
      <div style="display:flex;justify-content:space-between;font-size:0.6rem;color:var(--color-text-mute);margin-top:0.2rem;">
        <span>100% Phase 3</span><span>50/50</span><span>100% Phase 1</span>
      </div>
      <div id="${id}-out" style="margin-top:0.5rem;text-align:center;font-size:0.7rem;font-style:italic;">balanced portfolio · 4 Phase 1 / 3 Phase 3</div>
      <script>
        document.getElementById('${id}').addEventListener('input', function(){
          const v = +this.value;
          const lbl = v < 25 ? 'mostly mature partners · steady outcomes' : v < 60 ? 'balanced portfolio · 4 Phase 1 / 3 Phase 3' : 'higher-risk · skewed early-stage';
          document.getElementById('${id}-out').textContent = lbl;
        });
      </script>
    `);
  };

  D['portfolio-counterfactual'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);">
      <div style="font-size:0.55rem;color:var(--color-text-mute);letter-spacing:0.1em;" class="mono">COUNTERFACTUAL · your $100K</div>
      <div style="font-size:0.75rem;margin-top:0.3rem;line-height:1.4;">
        Without your allocation, we'd disburse <strong>~$58K less to MCK Mombasa</strong>, paused trauma counseling for <strong>~38 adolescents</strong>, and held off Phase 1 entry for <strong>2 prospective partners</strong>.
      </div>
    </div>
  `);

  D['portfolio-rebalancing'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">Q2 REBALANCE · suggested</div>
    <div style="font-size:0.7rem;display:flex;flex-direction:column;gap:0.3rem;">
      <div style="display:flex;justify-content:space-between;">
        <span>Wezesha CBO</span><span class="mono" style="color:#16A34A;">+$2,400</span>
      </div>
      <div style="display:flex;justify-content:space-between;">
        <span>Lenana CBO</span><span class="mono" style="color:#16A34A;">+$1,200</span>
      </div>
      <div style="display:flex;justify-content:space-between;">
        <span>MCK Mombasa</span><span class="mono" style="color:#DC2626;">−$3,600</span>
      </div>
    </div>
    <button style="margin-top:0.5rem;width:100%;padding:0.4rem;background:var(--color-accent);color:white;border:none;border-radius:var(--radius-btn);font-size:0.65rem;font-weight:600;">Approve rebalance</button>
  `);

  D['portfolio-multi-currency'] = () => frame(`
    <div style="display:flex;gap:0.3rem;margin-bottom:0.5rem;">
      ${['KES', 'USD', 'GBP', 'EUR'].map((c, i) =>
        i === 1
          ? `<button style="flex:1;padding:0.4rem;background:var(--color-accent);color:white;border:none;border-radius:var(--radius-btn);font-size:0.7rem;font-weight:700;" class="mono">${c}</button>`
          : `<button style="flex:1;padding:0.4rem;background:var(--color-surface);color:var(--color-text);border:1px solid var(--color-border);border-radius:var(--radius-btn);font-size:0.7rem;" class="mono">${c}</button>`
      ).join('')}
    </div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);" class="mono">
      $100,000 ≈ KES 12,950,000 · £79,300 · €92,500
    </div>
  `);

  D['portfolio-peer-funder-visibility'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;" class="mono">ALSO FUNDING THIS PORTFOLIO</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
      ${['Skoll Foundation', 'Gates Family Office', 'CIFF', 'Anonymous DAF'].map(f =>
        chip(f, { bg: 'var(--color-bg)', fg: 'var(--color-text)', style: 'border:1px solid var(--color-border)' })
      ).join('')}
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;font-style:italic;">All with consent · opt-in visibility</div>
  `);

  D['portfolio-allocation-api'] = () => frame(`
    <pre style="background:#0F172A;color:#86EFAC;padding:0.5rem;border-radius:var(--radius-btn);font-size:0.6rem;overflow-x:auto;line-height:1.4;margin:0;font-family:var(--font-mono);">curl https://api.thecare.fund/v1/portfolio \\
  -H "Authorization: Bearer pk_live..."
{
  "graduation_rate": 0.125,
  "active_partners": 7,
  "beneficiaries_ytd": 2987
}</pre>
  `);

  D['portfolio-slack-teams-integration'] = () => frame(`
    <div style="background:#F8F9FC;border-left:3px solid #611F69;padding:0.5rem;font-size:0.65rem;border-radius:0 var(--radius-card) var(--radius-card) 0;">
      <div style="font-weight:700;color:#1D1C1D;">The Care Fund <span style="font-weight:400;color:#616061;">APP · 9:01 AM</span></div>
      <div style="color:#1D1C1D;margin-top:0.2rem;">Weekly portfolio digest · Q2 W3</div>
      <div style="color:#616061;margin-top:0.2rem;">📈 SG compliance up 3% · 1 new partner brief · Mercy Heart published 24mo follow-up</div>
    </div>
  `);

  D['portfolio-daf-direct'] = () => frame(`
    <div style="background:#1B4D89;color:white;padding:0.6rem;border-radius:var(--radius-card);text-align:center;">
      <div style="font-size:0.55rem;letter-spacing:0.1em;opacity:0.85;" class="mono">DAF DIRECT®</div>
      <div class="display" style="font-size:0.85rem;font-weight:700;margin:0.3rem 0;">Give from your DAF</div>
      <div style="background:white;color:#1B4D89;padding:0.35rem;border-radius:var(--radius-btn);font-size:0.65rem;font-weight:700;">Select DAF sponsor →</div>
      <div style="font-size:0.55rem;opacity:0.8;margin-top:0.3rem;" class="mono">EIN: 88-XXXXXXX</div>
    </div>
  `);

  // ═══ COMMUNITY ════════════════════════════════════════════════════
  D['community-social-proof-counter'] = () => frame(`
    <div style="text-align:center;padding:0.5rem;">
      <div style="display:flex;justify-content:center;gap:0.2rem;margin-bottom:0.4rem;">
        ${[1,2,3,4,5].map(i => `
          <div style="width:24px;height:24px;border-radius:999px;background:linear-gradient(135deg,#${(0x8E6B4F + i*0x110000).toString(16).slice(0,6)} 0%,#5C3A24 100%);border:2px solid var(--color-surface);"></div>
        `).join('')}
      </div>
      <div class="display" style="font-size:1.3rem;font-weight:700;color:var(--color-text);">247 Kenyans</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);">backing Wezesha CBO this month</div>
    </div>
  `);

  D['community-donor-profiles'] = () => frame(`
    <div style="display:flex;gap:0.6rem;align-items:center;">
      <div style="width:42px;height:42px;background:linear-gradient(135deg,#8E6B4F 0%,#5C3A24 100%);border-radius:999px;flex-shrink:0;"></div>
      <div style="flex:1;font-size:0.7rem;">
        <div style="font-weight:700;">Amani K. · Nairobi</div>
        <div style="color:var(--color-text-mute);font-size:0.6rem;">Backing 3 CBOs in 2 counties · 18 mo</div>
      </div>
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.5rem;font-style:italic;text-align:center;">Public-by-choice · Strava-for-giving</div>
  `);

  D['community-chama-mode'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">YOUR GIVING CHAMA · 4 members</div>
    <div style="display:flex;gap:0.3rem;margin-bottom:0.5rem;">
      ${[1,2,3,4].map(i => `<div style="width:32px;height:32px;background:linear-gradient(135deg,#${(0x8E6B4F + i*0x111111).toString(16).slice(0,6)} 0%,#5C3A24 100%);border-radius:999px;border:2px solid var(--color-surface);"></div>`).join('')}
    </div>
    <div style="background:var(--color-bg);padding:0.5rem;border-radius:var(--radius-card);font-size:0.7rem;">
      <div>Pooling <strong>KES 4,000/mo</strong> to <strong>Wezesha CBO</strong></div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);">Treasurer: Sarah · next contribution: 1st of month</div>
    </div>
  `);

  D['community-gift-giving'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">GIFT IN SOMEONE'S NAME</div>
    <div style="font-size:0.7rem;">Recipient: <span style="font-weight:600;">Amani K.</span></div>
    <div style="font-size:0.7rem;margin-top:0.2rem;">In memory of: <span style="font-style:italic;">Mama Wanjiku</span></div>
    <div style="background:var(--color-accent-soft);padding:0.5rem;border-radius:var(--radius-card);margin-top:0.4rem;font-size:0.65rem;color:var(--color-accent);">
      🎁 Card → Amani's inbox · Partner choice: <strong>Wezesha CBO</strong>
    </div>
  `);

  D['community-anonymous-mode'] = () => frame(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
      <div>
        <div style="font-size:0.75rem;font-weight:600;">Show me on donor wall</div>
        <div style="font-size:0.6rem;color:var(--color-text-mute);">Public by choice · religious modesty respected</div>
      </div>
      <div style="width:34px;height:18px;background:var(--color-border);border-radius:999px;position:relative;">
        <div style="width:14px;height:14px;background:white;border-radius:999px;position:absolute;left:2px;top:2px;box-shadow:0 1px 2px rgba(0,0,0,0.2);"></div>
      </div>
    </div>
    <div style="background:var(--color-bg);padding:0.4rem;border-radius:var(--radius-card);font-size:0.6rem;color:var(--color-text-mute);" class="mono">→ Display: 'Anonymous donor'</div>
  `);

  D['community-monthly-ama'] = () => frame(`
    <div style="display:flex;gap:0.6rem;">
      ${photo('leader', 'shared/photos/leader-presenting.jpg', { height: '70px' })}
      <div style="flex:1;font-size:0.7rem;">
        <div style="font-size:0.55rem;color:var(--color-accent);font-weight:700;letter-spacing:0.05em;" class="mono">🎤 LIVE Q&amp;A · Thu Jun 13 · 7pm EAT</div>
        <div class="display" style="font-weight:700;font-size:0.85rem;">Caroline Wangui takes your questions</div>
        <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.2rem;">Reddit AMA · also on Zoom · 47 questions queued</div>
      </div>
    </div>
  `);

  D['community-diaspora-hometown'] = () => frame(`
    <div style="text-align:center;font-size:0.7rem;">
      <div style="display:inline-block;padding:0.3rem 0.6rem;background:var(--color-bg);border-radius:var(--radius-btn);font-weight:600;">🇬🇧 London</div>
      <div style="margin:0.4rem 0;font-size:1.1rem;">↓</div>
      <div style="display:inline-block;padding:0.3rem 0.6rem;background:var(--color-accent);color:white;border-radius:var(--radius-btn);font-weight:600;">🇰🇪 Kakamega County</div>
      <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;">3 CBOs working in your hometown</div>
    </div>
  `);

  D['community-donor-learning'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">📚 LESSON SERIES · 5 lessons · 22 min</div>
    <div style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.7rem;">
      <div style="padding:0.35rem 0.5rem;background:var(--color-accent-soft);color:var(--color-accent);border-radius:var(--radius-btn);font-weight:600;">1. How to evaluate a small CBO</div>
      <div style="padding:0.35rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);color:var(--color-text-mute);">2. What M&amp;E actually measures</div>
      <div style="padding:0.35rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);color:var(--color-text-mute);">3. When graduation matters</div>
      <div style="padding:0.35rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);color:var(--color-text-mute);">4. Safeguarding in practice</div>
      <div style="padding:0.35rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);color:var(--color-text-mute);">5. The cost of unrestricted</div>
    </div>
  `);

  // ═══ PARTNER TOOLS ════════════════════════════════════════════════
  D['partner-self-edit-dashboard'] = () => frame(`
    <div style="font-size:0.55rem;color:var(--color-text-mute);letter-spacing:0.1em;margin-bottom:0.4rem;" class="mono">PARTNER ADMIN · Wezesha CBO</div>
    <div style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.7rem;">
      ${['Edit story hook', 'Upload May photo', 'Update programs list', 'Post quarterly outcome'].map(t => `
        <div style="padding:0.35rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);display:flex;justify-content:space-between;">
          <span>${t}</span><span style="color:var(--color-accent);">→</span>
        </div>
      `).join('')}
    </div>
  `);

  D['partner-story-drafting-tool'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">PROMPT 2 of 5</div>
    <div style="font-size:0.75rem;margin-bottom:0.4rem;">What happened this month that surprised you?</div>
    <textarea placeholder="Three families re-unified earlier than we expected because…" style="width:100%;padding:0.5rem;border:1px solid var(--color-border);border-radius:var(--radius-btn);font-size:0.7rem;background:var(--color-bg);color:var(--color-text);font-family:var(--font-body);min-height:50px;resize:none;"></textarea>
    <div style="display:flex;justify-content:space-between;margin-top:0.4rem;font-size:0.6rem;color:var(--color-text-mute);">
      <span>Save draft</span><span>Next →</span>
    </div>
  `);

  D['partner-multilingual'] = () => frame(`
    <div style="display:flex;gap:0.3rem;margin-bottom:0.5rem;">
      <button style="flex:1;padding:0.4rem;background:var(--color-accent);color:white;border:none;border-radius:var(--radius-btn);font-size:0.7rem;font-weight:600;">Kiswahili</button>
      <button style="flex:1;padding:0.4rem;background:var(--color-surface);color:var(--color-text);border:1px solid var(--color-border);border-radius:var(--radius-btn);font-size:0.7rem;">English</button>
    </div>
    <div class="display" style="font-size:0.85rem;line-height:1.3;font-style:italic;">
      "Hatuokai familia. Tunatembea nazo hadi zinaposhindwa kutuhitaji."
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.3rem;">— Caroline Wangui · original Swahili</div>
  `);

  D['partner-peer-benchmarking'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">VS. ANONYMIZED PEERS</div>
    <div style="display:flex;flex-direction:column;gap:0.5rem;">
      <div>
        <div style="display:flex;justify-content:space-between;font-size:0.65rem;margin-bottom:0.2rem;">
          <span>Caseload retention</span><span class="mono"><strong>87%</strong> · peer avg 74%</span>
        </div>
        ${bar(87, '', { color: '#16A34A' })}
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;font-size:0.65rem;margin-bottom:0.2rem;">
          <span>Cost / beneficiary</span><span class="mono"><strong>$34</strong> · peer avg $41</span>
        </div>
        ${bar(83, '', { color: '#16A34A' })}
      </div>
    </div>
  `);

  D['partner-mentor-matching'] = () => frame(`
    <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.7rem;">
      <div style="flex:1;text-align:center;padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div style="font-weight:600;">A Child's Hope</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);" class="mono">PEER PARTNER · graduated 2018</div>
      </div>
      <div style="font-size:1.2rem;color:var(--color-accent);">🤝</div>
      <div style="flex:1;text-align:center;padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div style="font-weight:600;">VCE Kenya</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);" class="mono">PHASE 1 · since 2024</div>
      </div>
    </div>
  `);

  D['partner-application-portal'] = () => frame(`
    <div class="display" style="font-size:0.95rem;font-weight:600;margin-bottom:0.3rem;">Apply to The Care Fund</div>
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.5rem;">Open intake · we review quarterly · transparent criteria published</div>
    <div style="display:flex;flex-direction:column;gap:0.3rem;font-size:0.65rem;">
      <div style="padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">1. Org snapshot</div>
      <div style="padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">2. Theory of change</div>
      <div style="padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">3. References</div>
    </div>
  `);

  D['partner-sister-cbo-pairing'] = () => frame(`
    <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.7rem;">
      <div style="flex:1;text-align:center;padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div style="font-weight:600;">Wezesha CBO</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);">Nakuru · Kenya 🇰🇪</div>
      </div>
      <div style="font-size:1.2rem;">↔️</div>
      <div style="flex:1;text-align:center;padding:0.5rem;background:var(--color-bg);border-radius:var(--radius-card);">
        <div style="font-weight:600;">Mama Hope CBO</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);">Detroit, MI 🇺🇸</div>
      </div>
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);text-align:center;margin-top:0.4rem;font-style:italic;">Sister orgs · joint annual learning visit</div>
  `);

  // ═══ GOVERNANCE ═══════════════════════════════════════════════════
  D['gov-kra-tax-receipt'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);font-size:0.65rem;">
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--color-border);padding-bottom:0.3rem;margin-bottom:0.3rem;">
        <div>
          <div style="font-weight:700;">KRA Annual Receipt</div>
          <div style="font-size:0.55rem;color:var(--color-text-mute);" class="mono">PIN: A012345678X</div>
        </div>
        <div style="text-align:right;color:var(--color-text-mute);" class="mono">FY 2025</div>
      </div>
      <div style="display:flex;justify-content:space-between;"><span>Total given</span><span class="mono">KES 12,000</span></div>
      <div style="display:flex;justify-content:space-between;"><span>Receipts</span><span class="mono">12 monthly</span></div>
    </div>
  `);

  D['gov-gift-aid'] = () => frame(`
    <div style="text-align:center;padding:0.5rem;background:var(--color-accent-soft);border-radius:var(--radius-card);">
      <div style="font-size:0.55rem;color:var(--color-accent);font-weight:700;letter-spacing:0.1em;" class="mono">🇬🇧 UK GIFT AID</div>
      <div class="display" style="font-weight:700;font-size:1.1rem;margin:0.3rem 0;">+25% top-up</div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);">£100 from you → £125 to the partner</div>
    </div>
  `);

  D['gov-501c3-fiscal-host'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);">
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
        <span style="font-size:1.3rem;">🇺🇸</span>
        <div>
          <div style="font-size:0.75rem;font-weight:700;">501(c)(3) fiscal host</div>
          <div style="font-size:0.55rem;color:var(--color-text-mute);" class="mono">EIN: 88-XXXXXXX</div>
        </div>
      </div>
      <div style="font-size:0.65rem;color:var(--color-text-mute);">All US donations tax-deductible. DAFs · checks · ACH · wire · stock.</div>
    </div>
  `);

  D['gov-multi-jurisdiction-dashboard'] = () => frame(`
    <div style="font-size:0.65rem;color:var(--color-text-mute);margin-bottom:0.4rem;" class="mono">YOUR TAX TREATMENT</div>
    <div style="display:flex;flex-direction:column;gap:0.3rem;font-size:0.7rem;">
      <div style="display:flex;justify-content:space-between;padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">
        <span>🇺🇸 US</span><span style="color:#16A34A">✓ 501(c)(3) deductible</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">
        <span>🇬🇧 UK</span><span style="color:#16A34A">✓ Gift Aid eligible</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.3rem 0.5rem;background:var(--color-bg);border-radius:var(--radius-btn);">
        <span>🇰🇪 KE</span><span style="color:#16A34A">✓ KRA-recognized</span>
      </div>
    </div>
  `);

  D['gov-public-board'] = () => frame(`
    <div style="font-size:0.55rem;color:var(--color-text-mute);letter-spacing:0.1em;margin-bottom:0.4rem;" class="mono">GOVERNANCE · BOARD</div>
    <div style="display:flex;flex-direction:column;gap:0.3rem;font-size:0.7rem;">
      ${['Dr. Mary Wanjiru · Chair · A Child\'s Hope',
        'Pastor Daniel Mwangi · Member · CCA',
        'Sarah Otieno · Independent · Audit committee',
        'James Otieno · Member · Zion Zone'].map(p => `
        <div style="display:flex;align-items:center;gap:0.4rem;">
          <div style="width:24px;height:24px;background:linear-gradient(135deg,#8E6B4F 0%,#5C3A24 100%);border-radius:999px;"></div>
          <span style="font-size:0.65rem;">${p}</span>
        </div>
      `).join('')}
    </div>
  `);

  // ═══ CROSS-SECTOR NOVEL ═══════════════════════════════════════════
  D['novel-faith-partnership'] = () => frame(`
    <div style="display:flex;gap:0.6rem;align-items:center;">
      <div style="font-size:1.7rem;">⛪</div>
      <div style="flex:1;">
        <div style="font-size:0.55rem;color:var(--color-accent);letter-spacing:0.1em;font-weight:700;" class="mono">CONGREGATION GIVING</div>
        <div class="display" style="font-weight:700;font-size:0.85rem;">PCEA Kahawa Sukari</div>
        <div style="font-size:0.65rem;color:var(--color-text-mute);">340 members → Wezesha · KES 28,000/mo pooled</div>
      </div>
    </div>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;font-style:italic;text-align:center;">Reported back to the congregation as 'our CBO this year'</div>
  `);

  D['novel-embed-widget'] = () => frame(`
    <pre style="background:#0F172A;color:#86EFAC;padding:0.5rem;border-radius:var(--radius-btn);font-size:0.6rem;overflow-x:auto;line-height:1.4;margin:0;font-family:var(--font-mono);">&lt;script src="thecare.fund/embed.js"
  data-partner="wezesha-cbo"&gt;
&lt;/script&gt;</pre>
    <div style="font-size:0.6rem;color:var(--color-text-mute);margin-top:0.4rem;text-align:center;">Drops in any blog, news article, or partner site</div>
  `);

  D['novel-impact-ledger'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.5rem;border-radius:var(--radius-card);font-family:var(--font-mono);font-size:0.65rem;">
      <div style="color:var(--color-text-mute);margin-bottom:0.3rem;">YOUR KES 5,000 · TAGGED</div>
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;">
        <span>0.4 children</span><span style="color:#16A34A;">reunified</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;">
        <span>1.2 weeks</span><span style="color:#16A34A;">case mgmt</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.2rem 0;">
        <span>0.3 audits</span><span style="color:#16A34A;">contributed</span>
      </div>
    </div>
    <div style="font-size:0.55rem;color:var(--color-text-mute);margin-top:0.3rem;font-style:italic;">Carbon-credit-style atomic attribution</div>
  `);

  D['novel-office-hours'] = () => frame(`
    <div style="display:flex;gap:0.6rem;align-items:center;">
      <div style="text-align:center;padding:0.4rem;background:var(--color-accent-soft);border-radius:var(--radius-btn);">
        <div style="font-size:0.55rem;color:var(--color-accent);" class="mono">JUN</div>
        <div class="display" style="font-size:1.3rem;font-weight:700;color:var(--color-accent);line-height:1;">13</div>
      </div>
      <div style="flex:1;font-size:0.7rem;">
        <div style="font-weight:700;">Donor diligence office hours</div>
        <div style="font-size:0.6rem;color:var(--color-text-mute);">4-5pm EAT · open Zoom · Weza team + a partner leader</div>
      </div>
    </div>
  `);

  D['novel-watch-parties'] = () => frame(`
    <div style="background:var(--color-text);color:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);text-align:center;">
      <div style="font-size:0.55rem;letter-spacing:0.1em;opacity:0.7;" class="mono">● LIVE QUARTERLY</div>
      <div class="display" style="font-weight:700;font-size:0.95rem;margin:0.3rem 0;">Q1 Portfolio Review</div>
      <div style="font-size:0.6rem;opacity:0.8;">All 7 partners present · open to donors · Thu Jun 27, 6pm EAT</div>
      <button style="margin-top:0.4rem;padding:0.3rem 0.8rem;background:var(--color-bg);color:var(--color-text);border:none;border-radius:var(--radius-btn);font-size:0.65rem;font-weight:600;">📅 Add to calendar</button>
    </div>
  `);

  D['novel-portfolio-as-stat'] = () => frame(`
    <div style="background:var(--color-text);color:var(--color-bg);padding:0.6rem;border-radius:var(--radius-card);">
      <div style="font-size:0.55rem;letter-spacing:0.1em;opacity:0.7;" class="mono">@AMANI · BACKING</div>
      <div class="display" style="font-size:1.1rem;font-weight:700;line-height:1.2;margin-top:0.3rem;">3 Kenyan CBOs<br>· 2 counties<br>· 18 months running</div>
      <div style="font-size:0.55rem;opacity:0.7;margin-top:0.4rem;">— optional public profile chip</div>
    </div>
  `);

  D['novel-qr-poster'] = () => frame(`
    <div style="background:var(--color-bg);padding:0.5rem;border-radius:var(--radius-card);display:flex;gap:0.5rem;align-items:center;">
      <svg viewBox="0 0 50 50" style="width:50px;height:50px;background:white;padding:3px;border-radius:0.2rem;">
        ${Array.from({length: 8}, (_, i) => Array.from({length: 8}, (_, j) => {
          const fill = (i+j*3+(i*j)%5) % 3 === 0;
          return fill ? `<rect x="${i*6+2}" y="${j*6+2}" width="5" height="5" fill="#0F172A"/>` : '';
        }).join('')).join('')}
      </svg>
      <div style="flex:1;font-size:0.65rem;">
        <div style="font-weight:700;" class="display">Back Wezesha CBO</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);">Scan with M-PESA · KES 500/mo</div>
        <div style="font-size:0.55rem;color:var(--color-text-mute);margin-top:0.2rem;">↓ PDF poster for church/event</div>
      </div>
    </div>
  `);

  D['novel-partner-curated-readings'] = () => frame(`
    <div style="font-size:0.55rem;color:var(--color-text-mute);letter-spacing:0.1em;margin-bottom:0.4rem;" class="mono">CAROLINE READ THIS YEAR</div>
    <div style="display:flex;flex-direction:column;gap:0.3rem;font-size:0.7rem;">
      <div>📖 <em>Reading the Room</em> · Achebe</div>
      <div>📖 <em>Poor Economics</em> · Banerjee &amp; Duflo</div>
      <div>🎙 <em>Africa Daily</em> · BBC podcast</div>
      <div>📰 <em>Continent of Hope</em> · Wangari Maathai</div>
    </div>
  `);

  D['novel-restricted-unrestricted-slider'] = () => {
    const id = 'ru-' + Math.random().toString(36).slice(2,8);
    return frame(`
      <div style="display:flex;justify-content:space-between;font-size:0.6rem;color:var(--color-text-mute);margin-bottom:0.3rem;" class="mono">
        <span>RESTRICTED</span><span id="${id}-r">60%</span><span>UNRESTRICTED</span>
      </div>
      <input id="${id}-s" type="range" min="0" max="100" value="60" style="width:100%"/>
      <div style="font-size:0.65rem;color:var(--color-text-mute);margin-top:0.4rem;line-height:1.3;">
        Unrestricted funding is rare and partner-critical. Naming the choice forces you to confront it.
      </div>
      <script>
      document.getElementById('${id}-s').addEventListener('input', function(){
        document.getElementById('${id}-r').textContent = this.value + '%';
      });
      </script>
    `);
  };

  // ─── EXPOSE ────────────────────────────────────────────────────────
  window.FEATURE_DEMOS = D;

  // ─── DEFAULT FALLBACK ──────────────────────────────────────────────
  // For any feature not explicitly demo'd above, render a placeholder.
  window.renderFeatureDemo = function (featureId) {
    const fn = D[featureId];
    if (fn) {
      try { return fn(); } catch (e) { return `<div style="font-size:0.7rem;color:#DC2626;padding:0.5rem;">demo error: ${e.message}</div>`; }
    }
    // Fallback for the ~5 features without bespoke demos — keep it visual
    return `<div style="background:var(--color-bg);border:1px dashed var(--color-border);border-radius:var(--radius-card);padding:1rem;text-align:center;font-size:0.7rem;color:var(--color-text-mute);">
      <div style="font-size:1.3rem;margin-bottom:0.3rem;">🧪</div>
      <div>Demo not yet built · concept stage</div>
      <div class="mono" style="font-size:0.55rem;margin-top:0.3rem;">${featureId}</div>
    </div>`;
  };

})();
