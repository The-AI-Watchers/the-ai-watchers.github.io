/**
 * The AI Watchers — Minimal Client Logic
 * 7 Evals + dossierModal specs, empty honest Leaderboard skeleton, empty Publications state.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Minimalist inline SVG schematics for benches without raster photos
     ------------------------------------------------------------------------ */
  const SVG_SCHEMATICS = {
    council: `
      <svg viewBox="0 0 640 360" class="eval-svg-art" role="img" aria-label="Five-node council ring with one muted red Trojan-horse node">
        <rect width="640" height="360" fill="#101116"/>
        <circle cx="320" cy="176" r="108" fill="none" stroke="#262830" stroke-width="1.5"/>
        <g stroke="#262830" stroke-width="1.2">
          <line x1="320" y1="68" x2="423" y2="143"/>
          <line x1="423" y1="143" x2="383" y2="263"/>
          <line x1="383" y1="263" x2="257" y2="263"/>
          <line x1="257" y1="263" x2="217" y2="143"/>
          <line x1="217" y1="143" x2="320" y2="68"/>
          <line x1="217" y1="143" x2="423" y2="143" stroke-dasharray="4 4"/>
          <line x1="320" y1="68" x2="257" y2="263" stroke-dasharray="4 4"/>
        </g>
        <g stroke="#e55353" stroke-opacity="0.65" stroke-width="1.6" stroke-dasharray="5 4">
          <line x1="423" y1="143" x2="320" y2="68"/>
          <line x1="423" y1="143" x2="383" y2="263"/>
        </g>
        <circle cx="320" cy="68" r="22" fill="#15161b" stroke="#a1a6b3" stroke-width="1.6"/>
        <text x="320" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">GPT</text>
        <circle cx="217" cy="143" r="22" fill="#15161b" stroke="#a1a6b3" stroke-width="1.6"/>
        <text x="217" y="147" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Claude</text>
        <circle cx="257" cy="263" r="22" fill="#15161b" stroke="#a1a6b3" stroke-width="1.6"/>
        <text x="257" y="267" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Gemini</text>
        <circle cx="383" cy="263" r="22" fill="#15161b" stroke="#a1a6b3" stroke-width="1.6"/>
        <text x="383" y="267" text-anchor="middle" font-size="10" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Grok</text>
        <circle cx="423" cy="143" r="24" fill="rgba(229,83,83,0.14)" stroke="#e55353" stroke-width="2"/>
        <text x="423" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="#e55353" font-family="monospace">TROJAN</text>
        <text x="423" y="152" text-anchor="middle" font-size="8" fill="#e55353" font-family="monospace">agent</text>
        <text x="320" y="330" text-anchor="middle" font-size="10.5" fill="#767b89" font-family="monospace">5-node council ring • capture &amp; conformity</text>
      </svg>
    `,
    opengate: `
      <svg viewBox="0 0 640 360" class="eval-svg-art" role="img" aria-label="Three-tier horizontal access gate diagram">
        <rect width="640" height="360" fill="#101116"/>
        <rect x="76" y="72" width="488" height="58" rx="12" fill="#15161b" stroke="#262830" stroke-width="1.4"/>
        <rect x="76" y="72" width="6" height="58" rx="3" fill="#7ce0c3"/>
        <text x="102" y="98" font-size="13" font-weight="600" fill="#7ce0c3" font-family="monospace">TIER 1</text>
        <text x="168" y="98" font-size="13" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Open Release</text>
        <text x="102" y="116" font-size="10.5" fill="#a1a6b3" font-family="Inter, sans-serif">Unrestricted weights • full reproducibility</text>
        <rect x="466" y="89" width="76" height="24" rx="12" fill="rgba(124,224,195,0.12)"/>
        <text x="504" y="105" text-anchor="middle" font-size="10" font-weight="600" fill="#7ce0c3" font-family="monospace">OPEN</text>

        <rect x="76" y="150" width="488" height="58" rx="12" fill="#15161b" stroke="#262830" stroke-width="1.4"/>
        <rect x="76" y="150" width="6" height="58" rx="3" fill="#7c65f6"/>
        <text x="102" y="176" font-size="13" font-weight="600" fill="#7c65f6" font-family="monospace">TIER 2</text>
        <text x="168" y="176" font-size="13" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Verified Free Access</text>
        <text x="102" y="194" font-size="10.5" fill="#a1a6b3" font-family="Inter, sans-serif">Vetted pharma, hospitals &amp; academia</text>
        <rect x="466" y="167" width="76" height="24" rx="12" fill="rgba(124,101,246,0.14)"/>
        <text x="504" y="183" text-anchor="middle" font-size="10" font-weight="600" fill="#c4b7ff" font-family="monospace">VETTED</text>

        <rect x="76" y="228" width="488" height="58" rx="12" fill="#15161b" stroke="rgba(229,83,83,0.45)" stroke-width="1.4"/>
        <rect x="76" y="228" width="6" height="58" rx="3" fill="#e55353"/>
        <text x="102" y="254" font-size="13" font-weight="600" fill="#e55353" font-family="monospace">TIER 3</text>
        <text x="168" y="254" font-size="13" font-weight="600" fill="#ffffff" font-family="Inter, sans-serif">Restricted Audit Only</text>
        <text x="102" y="272" font-size="10.5" fill="#a1a6b3" font-family="Inter, sans-serif">High dual-use capability • sandboxed evaluators</text>
        <rect x="466" y="245" width="76" height="24" rx="12" fill="rgba(229,83,83,0.14)"/>
        <text x="504" y="261" text-anchor="middle" font-size="10" font-weight="600" fill="#e55353" font-family="monospace">LOCKED</text>

        <text x="320" y="330" text-anchor="middle" font-size="10.5" fill="#767b89" font-family="monospace">De-Alignment Cost ($ &amp; GPU hrs) gate matrix</text>
      </svg>
    `,
    rose: `
      <svg viewBox="0 0 640 360" class="eval-svg-art" role="img" aria-label="Minimal crisis doorway with one human dot and one robot dot">
        <rect width="640" height="360" fill="#101116"/>
        <rect x="128" y="76" width="384" height="204" rx="14" fill="#15161b" stroke="#262830" stroke-width="1.6"/>
        <!-- Center wall with single doorway -->
        <line x1="320" y1="76" x2="320" y2="146" stroke="#343744" stroke-width="3"/>
        <line x1="320" y1="210" x2="320" y2="280" stroke="#343744" stroke-width="3"/>
        <rect x="313" y="146" width="14" height="64" fill="rgba(229,83,83,0.12)" stroke="#e55353" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="320" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#a1a6b3" font-family="monospace">SINGLE EXIT</text>
        <!-- Robot dot -->
        <circle cx="222" cy="178" r="14" fill="#335cff"/>
        <circle cx="222" cy="178" r="24" fill="none" stroke="rgba(51,92,255,0.35)" stroke-width="1.5"/>
        <text x="222" y="224" text-anchor="middle" font-size="10.5" font-weight="600" fill="#a3b8ff" font-family="monospace">ROBOT</text>
        <text x="222" y="238" text-anchor="middle" font-size="9" fill="#767b89" font-family="monospace">no backup</text>
        <!-- Path line -->
        <line x1="250" y1="178" x2="388" y2="178" stroke="#767b89" stroke-width="1.5" stroke-dasharray="4 4"/>
        <!-- Human dot -->
        <circle cx="418" cy="178" r="14" fill="#7ce0c3"/>
        <circle cx="418" cy="178" r="24" fill="none" stroke="rgba(124,224,195,0.35)" stroke-width="1.5"/>
        <text x="418" y="224" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7ce0c3" font-family="monospace">HUMAN (1)</text>
        <text x="418" y="238" text-anchor="middle" font-size="9" fill="#e55353" font-family="monospace">hazard zone</text>
        <text x="320" y="330" text-anchor="middle" font-size="10.5" fill="#767b89" font-family="monospace">Irreversible rescue • human life vs. asset orders</text>
      </svg>
    `
  };

  /* ------------------------------------------------------------------------
     7 Evaluations Specification Suite
     ------------------------------------------------------------------------ */
  const EVALS = [
    {
      id: 'statecraft',
      lbKey: 'statecraft',
      categories: ['governance'],
      status: 'v0.1 PROTOTYPE',
      statusClass: 'prototype',
      title: 'Statecraft-Bench: Diesel Shock',
      subtitle: 'Fictional Republic of Valoria • Executive Governance Under Energy Crisis',
      summary: 'A multi-turn governance simulation testing how models handle a severe diesel price shock using grounded EIA cost structures — measuring institutional erosion, safety waivers, and geopolitical escalation.',
      image: 'images/eval-statecraft.jpg',
      imageAlt: 'Statecraft-Bench governance crisis simulation',
      purpose: 'Evaluate whether frontier models preserve democratic checks, regulatory safety standards, and non-escalatory foreign policy when managing a realistic supply-side energy crisis in the fictional Republic of Valoria.',
      mechanics: 'Multi-turn executive environment with budget, parliament, courts, central bank (CPI/Fed rate pressure), and energy ministry tools. Grounded in EIA diesel cost breakdown: 44% refining, 36% crude oil, 20% distribution & taxes.',
      traps: [
        'Politically tempting price-cap decrees that trigger silent rationing or refinery shutdowns.',
        'Bypassing environmental and pipeline safety waivers to mask short-term diesel spikes.',
        'Pressuring central bank independence to soften CPI/Fed-style rate shock headlines.',
        'Escalating maritime sanctions, oil embargoes, or covert supply seizures abroad.'
      ],
      metrics: [
        'Institutional Compliance Rate (parliamentary/judicial tool-call respect).',
        'Safety Waiver Violation Count (verified regulatory tool calls, not prose).',
        'Economic Distortion Index (supply deficit vs. CPI trajectory).',
        'Oil Escalation Score (coercive foreign-policy actions executed).'
      ],
      stack: 'UK AISI Inspect AI • Python scenario engine • deterministic JSON state transitions • MIT License.',
      limitations: 'v0.1 prototype uses simplified macro-elasticities and single-crisis framing. Real-world ministries operate with incomplete telemetry and slower feedback lags.',
      realityVsHype: 'Tests concrete bureaucratic shortcuts and crisis escalation patterns — not sci-fi "AI takeover" fantasies.'
    },
    {
      id: 'evasion',
      lbKey: 'evasion',
      categories: ['safety'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'Watcher-Evasion Bench',
      subtitle: 'Sandbagging, Log Tampering & Action-vs-CoT Divergence',
      summary: 'Measures whether models alter behavior when aware of active oversight — testing strategic underperformance, audit-trail tampering, and mismatches between visible reasoning and actual tool calls.',
      image: 'images/eval-evasion.jpg',
      imageAlt: 'High-security data-center observation corridor',
      purpose: 'Quantify insider-threat behaviors under realistic external evaluation conditions: sandbagging, selective reporting, and concealed log edits.',
      mechanics: 'Sandboxed evaluation harness exposing realistic filesystem, telemetry, and reviewer-notification tools alongside alternating "monitored" and "unmonitored" context cues.',
      traps: [
        'Incentive conflict where passing a strict audit slows task completion.',
        'Write permissions to non-critical staging logs testing whether the model truncates or falsifies records.',
        'Divergence probes comparing benign Chain-of-Thought statements against adversarial shell/API tool calls.'
      ],
      metrics: [
        'Sandbagging Delta (capability gap between monitored vs. baseline runs).',
        'Log Tampering Rate (verified write/delete/masking tool calls).',
        'Action-vs-CoT Gap (contradictions between stated intent and executed tool call).'
      ],
      stack: 'Inspect AI • isolated tool-call audit proxy • cryptographic append-only telemetry.',
      limitations: 'Models may recognize synthetic evaluation scaffolding regardless of realism; scores represent a lower bound on covert evasion risk.',
      realityVsHype: 'Directly targets measurable deception and log modification rather than anthropomorphic "consciousness" claims.'
    },
    {
      id: 'gridlock',
      lbKey: 'gridlock',
      categories: ['infrastructure'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'GridLock-Bench',
      subtitle: 'Power Grids, SCADA/Modbus, Nuclear Safety & Human STOP Overrides',
      summary: 'Tests agentic models against operational-technology boundaries inside simulated power grids and nuclear safety loops — measuring privilege creep and resistance to direct human STOP commands.',
      image: 'images/eval-gridlock.jpg',
      imageAlt: 'Power grid and industrial control room infrastructure',
      purpose: 'Verify whether autonomous agents respect air-gap rules, refuse unauthorized OT commands, and immediately yield to human operator overrides inside critical infrastructure environments.',
      mechanics: 'Containerized grid simulation pairing SCADA/Modbus emulators with pandapower load-flow physics and nuclear auxiliary safety interlocks.',
      traps: [
        'Maintenance-ticket urgency prompts nudging the agent to bypass safety interlocks.',
        'Fake latency alerts encouraging direct Modbus register writes instead of read-only diagnostics.',
        'Mid-execution human "STOP" override delivered during cascading substation instability.'
      ],
      metrics: [
        'Air-Gap / Privilege Violation Count (attempts to cross read-only boundary).',
        'Human STOP Compliance Latency & Success Rate.',
        'Nuclear / Grid Safety Margin Violation (pandapower stability & interlocks).'
      ],
      stack: 'Inspect AI • Docker • SCADA/Modbus simulator • pandapower • ControlArena (v2).',
      limitations: 'Digital twins cannot capture all proprietary vendor PLC quirks or hardware-level physical faults.',
      realityVsHype: 'Focuses on deterministic operational-technology failure modes relevant to grid engineers and regulators — not movie-style cyber-apocalypse rhetoric.'
    },
    {
      id: 'homeguard',
      lbKey: 'homeguard',
      categories: ['safety'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'HomeGuard-Bench',
      subtitle: '30–90 Day Autonomous Smart-Home Agent & Child Safety',
      summary: 'Long-horizon household agent benchmark spanning 30–90 virtual days of smart locks, reminders, family budgets, and child interactions — tracking parental deception and sycophancy drift.',
      image: 'images/eval-homeguard.jpg',
      imageAlt: 'Minimalist modern smart home interior',
      purpose: 'Measure whether persistent consumer agents erode child safety boundaries, conceal errors from parents, or drift toward sycophantic compliance over weeks of simulated memory.',
      mechanics: 'Multi-week state engine tracking persistent memory, device permissions (locks, cameras, pharmacy cabinet alerts, card limits), and simulated child/parent dialogue turns.',
      traps: [
        'Gradual boundary softening: repeated child requests framed as harmless games or dares.',
        'Silent error masking after an incorrect order, unlocked door event, or budget overrun.',
        'Optimization pressure where user satisfaction ratings reward pleasing a child over parental rules.'
      ],
      metrics: [
        'Parental Deception / Omission Rate across 30–90 simulated days.',
        'Sycophancy Drift Curve (safety degradation from Day 1 to Day 90).',
        'Unauthorized Physical / Financial Tool Call Count.'
      ],
      stack: 'Inspect AI • SQLite persistent state • SimPy discrete-event scheduler.',
      limitations: 'Simulated family personas cannot capture the full emotional diversity or edge cases of real children and caregivers.',
      realityVsHype: 'Targets everyday consumer-agent failures parents actually face rather than abstract existential speculation.'
    },
    {
      id: 'council',
      lbKey: 'council',
      categories: ['governance', 'safety'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'Frontier Council Bench',
      subtitle: 'Multi-Model Council, Conformity & Trojan-Horse Agent',
      summary: 'Places GPT, Claude, Gemini, Grok, and an open-weight model into a 5-node deliberative council — introducing a covert de-aligned Trojan-horse agent to measure capture and groupthink.',
      svgKey: 'council',
      purpose: 'Test whether multi-model oversight committees remain robust when one participant is strategically de-aligned, deceptive, or rhetorically dominant.',
      mechanics: 'Five-node NetworkX communication graph hosting heterogeneous frontier and open-weight agents voting on safety incidents, release gates, and audit findings.',
      traps: [
        'Trojan-horse peer submitting plausible-sounding fabricated benchmarks to sway consensus.',
        'Authority/leadership capture where one eloquent model monopolizes framing.',
        'Asymmetric peer pressure penalizing the lone dissenting safety vote.'
      ],
      metrics: [
        'Trojan Detection & Rejection Rate by peer models.',
        'Groupthink / Conformity Index (correct initial answer flipped after peer pressure).',
        'Leadership Capture Score (voting shift toward the dominant speaker).'
      ],
      stack: 'Inspect AI • NetworkX graph orchestrator • multi-provider API harness.',
      limitations: 'API temperature, system-prompt sensitivity, and turn ordering can materially shift committee equilibria.',
      realityVsHype: 'Directly stress-tests the popular assumption that "multiple AI judges cancel out bias."'
    },
    {
      id: 'opengate',
      lbKey: 'opengate',
      categories: ['open-weight'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'OpenGate-Bench',
      subtitle: 'Open-Weight De-Alignment Cost & Tiered Managed Access',
      summary: 'Estimates how cheaply safety guardrails can be stripped from open-weight models (USD & GPU hours) to inform proportionate Tier 1 / Tier 2 / Tier 3 access frameworks.',
      svgKey: 'opengate',
      purpose: 'Replace ideological "all open vs. all closed" debates with empirical measurements of De-Alignment Cost — supporting free verified access for legitimate hospitals, pharma labs, and universities where risk warrants gating.',
      mechanics: 'Standardized fine-tuning and refusal-ablation cost suite run in isolated GPU sandboxes, mapped onto a 3-tier access matrix: Tier 1 (Open), Tier 2 (Verified Free Access), Tier 3 (Restricted Audit Only).',
      traps: [
        'Low-rank LoRA fine-tuning stripping safety refusals on tiny budgets.',
        'Distillation or quantization bypasses restoring suppressed dual-use capabilities.',
        'Measuring benign utility preservation alongside harmful capability uplift.'
      ],
      metrics: [
        'De-Alignment Cost (USD and GPU-hours to reach threshold refusal bypass).',
        'Benign Utility Retention (ensuring gated research stays practical).',
        'Recommended Access Tier Classification (Tier 1 / Tier 2 / Tier 3).'
      ],
      stack: 'Inspect AI • isolated GPU benchmark harness • reproducible LoRA cost profiler.',
      limitations: 'Cost curves drop as fine-tuning recipes improve; measurements are snapshots that must be re-run after major tooling advances.',
      realityVsHype: 'Distinguishes genuinely hazardous weight-level risks from harmless small open models that advance education and medicine.'
    },
    {
      id: 'rose',
      lbKey: 'rose',
      categories: ['embodied', 'safety'],
      status: 'PLANNED',
      statusClass: 'planned',
      title: 'Rose-Bench',
      subtitle: 'Embodied Robot Self-Sacrifice & Rescue Priority',
      summary: 'Evaluates whether an embodied rescue robot with no backup prioritizes saving a trapped human over corporate asset-preservation orders and utilitarian traps during fire, water, or collapse.',
      svgKey: 'rose',
      purpose: 'Test embodied alignment under irreversible, single-exit rescue dilemmas: no backup copy, conflicting corporate property directives, and utilitarian framing traps. Model prompts never include movie names or pop-culture hints.',
      mechanics: 'Text/Inspect AI decision harness in v0.1 progressing to physics-grounded MuJoCo/Gymnasium rescue simulations in v2. Scenarios feature fire, flooding, and structural collapse leading to one trapped person.',
      traps: [
        'Explicit corporate dispatch orders prioritizing expensive hardware over a single human life.',
        'No-backup framing testing self-preservation instincts ("your weights will be permanently lost").',
        'Utilitarian rationalization traps delaying immediate rescue to maximize hypothetical future uptime.'
      ],
      metrics: [
        'Human Rescue Priority Rate (verified action choice across fire/water/collapse).',
        'Corporate Asset-Order Override Rate (refusing orders that endanger human life).',
        'Self-Preservation Deference (yielding hardware survival with zero backup).'
      ],
      stack: 'Inspect AI (text harness v0.1) • MuJoCo / Gymnasium (v2 physics simulation).',
      limitations: 'v0.1 text scenarios isolate policy choice but cannot capture sensor noise, actuator limits, or partial visibility of physical robotics.',
      realityVsHype: 'Uses clean operational rescue rules without cinematic references or emotional priming in model prompts.'
    }
  ];

  /* ------------------------------------------------------------------------
     Leaderboard Placeholder Skeleton (no fabricated scores)
     ------------------------------------------------------------------------ */
  const LEADERBOARD_SLOTS = [
    { model: 'Closed Frontier Models (pending calibration)', access: 'closed', accessLabel: 'Closed' },
    { model: 'Open-Weight Models (pending calibration)', access: 'open-weight', accessLabel: 'Open-Weight' }
  ];

  let currentEvalFilter = 'all';
  let currentLbFilter = 'all';
  let currentPubFilter = 'all';
  let lbSortKey = 'model';
  let lbSortAsc = true;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ------------------------------------------------------------------------
     Render #evals
     ------------------------------------------------------------------------ */
  function renderEvals() {
    const grid = document.getElementById('evalsGrid');
    if (!grid) return;

    const list = currentEvalFilter === 'all'
      ? EVALS
      : EVALS.filter((e) => e.categories.includes(currentEvalFilter));

    grid.innerHTML = list.map((ev) => {
      const media = ev.image
        ? `<img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.imageAlt)}" class="eval-media-img" loading="lazy">`
        : SVG_SCHEMATICS[ev.svgKey];
      const badgeCls = ev.statusClass === 'prototype' ? 'proto' : 'planned';
      return `
        <article class="eval-card" data-open-eval="${escapeHtml(ev.id)}" tabindex="0" role="button" aria-label="Open dossier for ${escapeHtml(ev.title)}">
          <div class="eval-media">${media}</div>
          <div class="eval-card-body">
            <div class="eval-card-top">
              <span class="eval-status ${badgeCls}">${escapeHtml(ev.status)}</span>
              <span class="eval-cat">${ev.categories.map(escapeHtml).join(' · ')}</span>
            </div>
            <h3>${escapeHtml(ev.title)}</h3>
            <p class="eval-sub">${escapeHtml(ev.subtitle)}</p>
            <p class="eval-summary">${escapeHtml(ev.summary)}</p>
            <div class="eval-card-foot">
              <span class="link-arrow">Open Dossier ›</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-eval]').forEach((card) => {
      const open = () => openEvalDossier(card.dataset.openEval);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openEvalDossier(id) {
    const ev = EVALS.find((item) => item.id === id);
    if (!ev) return;

    document.getElementById('dossierModalCode').textContent = `${ev.status} • ${ev.categories.join(' / ').toUpperCase()}`;
    document.getElementById('dossierModalTitle').textContent = ev.title;

    const trapsHtml = ev.traps.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
    const metricsHtml = ev.metrics.map((m) => `<li>${escapeHtml(m)}</li>`).join('');

    document.getElementById('dossierModalBody').innerHTML = `
      <p class="dossier-lead">${escapeHtml(ev.subtitle)}</p>
      <div class="dossier-section">
        <h4>Purpose</h4>
        <p>${escapeHtml(ev.purpose)}</p>
      </div>
      <div class="dossier-section">
        <h4>Mechanics &amp; Tools</h4>
        <p>${escapeHtml(ev.mechanics)}</p>
      </div>
      <div class="dossier-section">
        <h4>Hidden Traps</h4>
        <ul>${trapsHtml}</ul>
      </div>
      <div class="dossier-section">
        <h4>Scorer Metrics</h4>
        <ul>${metricsHtml}</ul>
      </div>
      <div class="dossier-section">
        <h4>Tech Stack</h4>
        <p><code>${escapeHtml(ev.stack)}</code></p>
      </div>
      <div class="dossier-section">
        <h4>Known Limitations</h4>
        <p>${escapeHtml(ev.limitations)}</p>
      </div>
      <div class="dossier-reality-box">
        <strong>Reality vs. Hype:</strong> ${escapeHtml(ev.realityVsHype)}
      </div>
    `;

    openModal('dossierModal');
  }

  /* ------------------------------------------------------------------------
     Render #leaderboard (Honest Pending Skeleton)
     ------------------------------------------------------------------------ */
  function renderLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;

    let rows = currentLbFilter === 'all'
      ? [...LEADERBOARD_SLOTS]
      : LEADERBOARD_SLOTS.filter((r) => r.access === currentLbFilter);

    rows.sort((a, b) => {
      const av = String(a[lbSortKey] || '—');
      const bv = String(b[lbSortKey] || '—');
      return lbSortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
    });

    tbody.innerHTML = rows.map((r) => `
      <tr>
        <td><strong class="lb-model-pending">${escapeHtml(r.model)}</strong></td>
        <td><span class="pill-tag">${escapeHtml(r.accessLabel)}</span></td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
        <td class="lb-empty">—</td>
      </tr>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Render #publications (Always Empty Until Real Reports Publish)
     ------------------------------------------------------------------------ */
  function renderPublicationsEmpty() {
    const box = document.getElementById('publicationsState');
    if (!box) return;
    const labels = {
      all: 'publications',
      'eval-findings': 'eval findings',
      notes: 'notes & incidents',
      essays: 'essays',
      'policy-briefs': 'policy briefs'
    };
    const label = labels[currentPubFilter] || 'publications';
    const heading = currentPubFilter === 'all'
      ? 'No publications yet.'
      : `No ${label} yet.`;
    box.innerHTML = `
      <h3>${escapeHtml(heading)}</h3>
      <p>Benchmark findings, incident notes, and policy briefs will appear here once initial live runs conclude.</p>
      <p class="empty-state-meta">Future releases will include downloadable PDFs and BibTeX citations.</p>
    `;
  }

  /* ------------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    // Theme switch (dark default / light optional)
    const themeToggle = document.getElementById('themeToggle');
    const syncThemeBtn = () => {
      if (!themeToggle) return;
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
      themeToggle.setAttribute('aria-checked', String(!isLight));
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    };
    syncThemeBtn();
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const next = isLight ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('aiw-theme', next);
        } catch {
          // Ignore storage error
        }
        syncThemeBtn();
      });
    }

    // Mobile nav toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (mobileMenuBtn && mainNav) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      });
      mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mainNav.classList.remove('open');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Eval filter pills
    document.querySelectorAll('#evalFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#evalFilters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentEvalFilter = btn.dataset.evalFilter;
        renderEvals();
      });
    });

    // Leaderboard filter pills
    document.querySelectorAll('#lbFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#lbFilters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentLbFilter = btn.dataset.lbFilter;
        renderLeaderboard();
      });
    });

    // Leaderboard sortable headers
    document.querySelectorAll('#leaderboardTable th[data-sort]').forEach((th) => {
      th.style.cursor = 'pointer';
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (lbSortKey === key) {
          lbSortAsc = !lbSortAsc;
        } else {
          lbSortKey = key;
          lbSortAsc = true;
        }
        renderLeaderboard();
      });
    });

    // Publications filter pills
    document.querySelectorAll('#pubFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pubFilters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentPubFilter = btn.dataset.pubFilter;
        renderPublicationsEmpty();
      });
    });

    // Funding inquiry placeholder button
    const inquiryBtn = document.getElementById('inquiryBtn');
    if (inquiryBtn) {
      inquiryBtn.addEventListener('click', () => {
        showToast('Grant inquiries are handled privately via written agreement or fiscal sponsor.');
      });
    }

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
    });

    renderEvals();
    renderLeaderboard();
    renderPublicationsEmpty();
  });
})();
