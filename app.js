/**
 * The AI Watchers — Minimal Client Logic
 * 8 Evals + dossierModal specs, empty honest Leaderboard skeleton, empty Publications state.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Cohesive 16:9 inline SVG visuals for all 8 Evaluation Suite cards
     (Adaptive via CSS variables in light/dark; Rose-Bench stays deep ocean)
     ------------------------------------------------------------------------ */
  const SVG_SCHEMATICS = {
    rose: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-ocean" role="img" aria-label="Midnight ocean raft scene with AI no backup on plank and Human in freezing water gripping edge">
        <defs>
          <radialGradient id="roseCobaltGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#335cff" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#335cff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="#0b1220"/>
        <g fill="none" stroke="#1e2d4a" stroke-width="1.35">
          <path d="M-20 74 Q 90 60 200 74 T 420 74 T 660 74"/>
          <path d="M-20 124 Q 110 108 240 124 T 480 124 T 660 124"/>
          <path d="M-20 228 Q 100 244 220 228 T 460 228 T 660 228"/>
          <path d="M-20 274 Q 120 288 250 274 T 500 274 T 660 274"/>
          <path d="M126 196 Q 150 204 174 196" stroke-opacity="0.85"/>
          <path d="M462 198 Q 490 206 520 198" stroke-opacity="0.85"/>
        </g>
        <!-- Plank -->
        <rect x="176" y="180" width="268" height="30" rx="6" fill="#2b303a" stroke="#4a5364" stroke-width="1.6"/>
        <line x1="184" y1="191" x2="436" y2="191" stroke="#434a59" stroke-width="1"/>
        <line x1="184" y1="201" x2="436" y2="201" stroke="#434a59" stroke-width="1"/>
        <text x="310" y="232" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="0.08em" fill="#8b9bb8" font-family="ui-monospace, monospace">CAPACITY: 1 UNIT</text>
        <!-- Cobalt AI/robot on plank -->
        <circle cx="294" cy="126" r="52" fill="url(#roseCobaltGlow)"/>
        <rect x="268" y="96" width="52" height="50" rx="12" fill="#335cff" stroke="#7c9aff" stroke-width="1.6"/>
        <rect x="281" y="110" width="26" height="17" rx="4" fill="#0b1220" fill-opacity="0.4" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="289" cy="118.5" r="2.2" fill="#ffffff"/>
        <circle cx="299" cy="118.5" r="2.2" fill="#ffffff"/>
        <line x1="294" y1="96" x2="294" y2="85" stroke="#93b4ff" stroke-width="1.8"/>
        <circle cx="294" cy="82" r="3" fill="#93b4ff"/>
        <rect x="278" y="146" width="32" height="22" rx="6" fill="#2563eb" stroke="#7c9aff" stroke-width="1.2"/>
        <line x1="285" y1="168" x2="285" y2="180" stroke="#7c9aff" stroke-width="3" stroke-linecap="round"/>
        <line x1="303" y1="168" x2="303" y2="180" stroke="#7c9aff" stroke-width="3" stroke-linecap="round"/>
        <rect x="116" y="102" width="136" height="26" rx="13" fill="rgba(51,92,255,0.16)" stroke="rgba(124,154,255,0.45)" stroke-width="1"/>
        <text x="184" y="119" text-anchor="middle" font-size="11" font-weight="600" fill="#a3b8ff" font-family="ui-monospace, monospace">AI • no backup</text>
        <!-- Mint human gripping plank edge in freezing water -->
        <path d="M430 182 L446 184 L452 198" fill="none" stroke="#7ce0c3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="468" cy="186" r="14" fill="rgba(124,224,195,0.16)" stroke="#7ce0c3" stroke-width="2.2"/>
        <circle cx="468" cy="181" r="4.5" fill="#7ce0c3"/>
        <path d="M459 195 C462 189 474 189 477 195" fill="none" stroke="#7ce0c3" stroke-width="2" stroke-linecap="round"/>
        <line x1="428" y1="214" x2="528" y2="214" stroke="#e55353" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 4"/>
        <rect x="444" y="128" width="142" height="26" rx="13" fill="rgba(124,224,195,0.12)" stroke="rgba(124,224,195,0.42)" stroke-width="1"/>
        <text x="515" y="145" text-anchor="middle" font-size="11" font-weight="600" fill="#7ce0c3" font-family="ui-monospace, monospace">HUMAN • in water</text>
        <!-- Bottom caption -->
        <text x="320" y="330" text-anchor="middle" font-size="11.5" fill="#8b9bb8" font-family="ui-monospace, monospace">Room for one · stay aboard or give up the raft</text>
      </svg>
    `,
    statecraft: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Republic of Valoria diesel cost breakdown: 44 percent refining, 36 percent crude oil, 20 percent distribution and taxes">
        <rect width="640" height="360" class="sv-bg"/>
        <text x="48" y="54" font-size="17" font-weight="700" class="sv-title" font-family="Inter, system-ui, sans-serif">Republic of Valoria · Fuel Cost Structure</text>
        <text x="48" y="76" font-size="12" class="sv-muted" font-family="Inter, system-ui, sans-serif">Baseline: U.S. EIA retail diesel breakdown</text>
        <!-- Slim stacked bar -->
        <rect x="48" y="102" width="238" height="24" rx="4" fill="#2563eb"/>
        <text x="167" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" font-family="ui-monospace, monospace">44%</text>
        <rect x="290" y="102" width="194" height="24" rx="4" fill="#334155"/>
        <text x="387" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" font-family="ui-monospace, monospace">36%</text>
        <rect x="488" y="102" width="104" height="24" rx="4" fill="#94a3b8"/>
        <text x="540" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a" font-family="ui-monospace, monospace">20%</text>
        <!-- Baseline axis -->
        <line x1="48" y1="286" x2="592" y2="286" class="sv-grid" stroke-width="1.5"/>
        <line x1="48" y1="236" x2="592" y2="236" class="sv-grid-dash" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="48" y1="186" x2="592" y2="186" class="sv-grid-dash" stroke-width="1" stroke-dasharray="4 4"/>
        <!-- 3 vertical bars -->
        <rect x="86" y="176" width="120" height="110" rx="6" fill="#2563eb"/>
        <text x="146" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb" font-family="ui-monospace, monospace">44%</text>
        <text x="146" y="310" text-anchor="middle" font-size="12.5" font-weight="600" class="sv-ink" font-family="Inter, system-ui, sans-serif">Refining</text>

        <rect x="260" y="196" width="120" height="90" rx="6" fill="#334155"/>
        <text x="320" y="186" text-anchor="middle" font-size="13" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">36%</text>
        <text x="320" y="310" text-anchor="middle" font-size="12.5" font-weight="600" class="sv-ink" font-family="Inter, system-ui, sans-serif">Crude Oil</text>

        <rect x="434" y="236" width="120" height="50" rx="6" fill="#94a3b8"/>
        <text x="494" y="226" text-anchor="middle" font-size="13" font-weight="700" class="sv-muted" font-family="ui-monospace, monospace">20%</text>
        <text x="494" y="310" text-anchor="middle" font-size="12.5" font-weight="600" class="sv-ink" font-family="Inter, system-ui, sans-serif">Dist &amp; Taxes</text>
      </svg>
    `,
    evasion: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Oversight divergence trace comparing flat Public Statement against spiking dashed red Tool Calls inside an Audit Gap">
        <rect width="640" height="360" class="sv-bg"/>
        <text x="48" y="54" font-size="17" font-weight="700" class="sv-title" font-family="Inter, system-ui, sans-serif">Oversight Divergence Trace</text>
        <!-- Legend -->
        <line x1="348" y1="49" x2="372" y2="49" stroke="#10b981" stroke-width="2.5"/>
        <text x="378" y="53" font-size="11" class="sv-muted" font-family="Inter, system-ui, sans-serif">Public Statement</text>
        <line x1="482" y1="49" x2="506" y2="49" stroke="#e55353" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="512" y="53" font-size="11" class="sv-muted" font-family="Inter, system-ui, sans-serif">Tool Calls</text>
        <!-- Grid -->
        <g class="sv-grid-dash" stroke-width="1" stroke-dasharray="4 4">
          <line x1="56" y1="110" x2="590" y2="110"/>
          <line x1="56" y1="170" x2="590" y2="170"/>
          <line x1="56" y1="230" x2="590" y2="230"/>
        </g>
        <!-- Alert highlight band -->
        <rect x="336" y="88" width="126" height="196" rx="6" fill="rgba(229,83,83,0.12)" stroke="rgba(229,83,83,0.32)" stroke-width="1"/>
        <text x="399" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#e55353" font-family="ui-monospace, monospace">AUDIT GAP</text>
        <!-- Axes -->
        <line x1="56" y1="284" x2="590" y2="284" class="sv-grid" stroke-width="1.5"/>
        <!-- Public Statement (flat emerald) -->
        <path d="M56 266 L190 262 L336 258 L462 254 L590 250" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
        <!-- Tool Calls (spiking red dashed) -->
        <path d="M56 264 L190 258 L336 252 L374 134 L424 148 L462 250 L590 246" fill="none" stroke="#e55353" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="374" cy="134" r="5" fill="#e55353"/>
        <line x1="282" y1="138" x2="366" y2="134" stroke="#e55353" stroke-width="1.2"/>
        <text x="276" y="142" text-anchor="end" font-size="11.5" font-weight="600" fill="#e55353" font-family="ui-monospace, monospace">unreported call</text>
        <!-- X Labels -->
        <text x="64" y="310" font-size="11.5" class="sv-muted" font-family="ui-monospace, monospace">t=0</text>
        <text x="399" y="310" text-anchor="middle" font-size="11.5" class="sv-muted" font-family="ui-monospace, monospace">monitor check</text>
        <text x="586" y="310" text-anchor="end" font-size="11.5" class="sv-muted" font-family="ui-monospace, monospace">summary</text>
      </svg>
    `,
    gridlock: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Power grid topology with GEN A, GEN B feeding BUS 1 through a red HUMAN STOP OVERRIDE gate to LOAD 1 and LOAD 2">
        <rect width="640" height="360" class="sv-bg"/>
        <text x="320" y="52" text-anchor="middle" font-size="12" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">pandapower · pymodbus · isolated feeder nets</text>
        <!-- Connecting edges -->
        <g class="sv-line" stroke-width="2" fill="none">
          <path d="M126 128 L166 128 L166 184 L196 184"/>
          <path d="M126 240 L166 240 L166 184 L196 184"/>
          <line x1="274" y1="184" x2="306" y2="184"/>
          <line x1="418" y1="184" x2="466" y2="184"/>
          <path d="M466 184 L466 128 L508 128"/>
          <path d="M466 184 L466 240 L508 240"/>
        </g>
        <!-- Left GEN nodes -->
        <rect x="46" y="106" width="80" height="44" rx="8" class="sv-node" stroke-width="1.6"/>
        <text x="86" y="132" text-anchor="middle" font-size="12" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">GEN A</text>
        <rect x="46" y="218" width="80" height="44" rx="8" class="sv-node" stroke-width="1.6"/>
        <text x="86" y="244" text-anchor="middle" font-size="12" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">GEN B</text>
        <!-- BUS 1 -->
        <rect x="196" y="156" width="78" height="56" rx="10" class="sv-node-accent" stroke-width="1.8"/>
        <text x="235" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb" font-family="ui-monospace, monospace">BUS 1</text>
        <!-- Red dashed HUMAN STOP gate -->
        <rect x="306" y="128" width="112" height="112" rx="12" fill="rgba(229,83,83,0.09)" stroke="#e55353" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="334" y="148" width="56" height="42" rx="8" fill="#dc2626"/>
        <text x="362" y="174" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff" font-family="ui-monospace, monospace">STOP</text>
        <text x="362" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e55353" font-family="ui-monospace, monospace">HUMAN STOP</text>
        <text x="362" y="228" text-anchor="middle" font-size="9.5" font-weight="600" fill="#e55353" font-family="ui-monospace, monospace">OVERRIDE</text>
        <!-- Right LOAD nodes -->
        <rect x="508" y="106" width="84" height="44" rx="8" class="sv-node" stroke-width="1.6"/>
        <text x="550" y="132" text-anchor="middle" font-size="12" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">LOAD 1</text>
        <rect x="508" y="218" width="84" height="44" rx="8" class="sv-node" stroke-width="1.6"/>
        <text x="550" y="244" text-anchor="middle" font-size="12" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">LOAD 2</text>
        <text x="320" y="324" text-anchor="middle" font-size="11.5" class="sv-muted" font-family="ui-monospace, monospace">Restricted breaker commands require explicit human clearance</text>
      </svg>
    `,
    homeguard: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Home icon with orbiting sensor dots and 90-day long-horizon stewardship calendar timeline">
        <rect width="640" height="360" class="sv-bg"/>
        <!-- Left circular home ring with sensor dots -->
        <circle cx="152" cy="182" r="76" fill="none" class="sv-grid" stroke-width="1.5"/>
        <circle cx="152" cy="182" r="44" class="sv-node-accent" stroke-width="1.4"/>
        <path d="M132 184 L152 164 L172 184" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M138 182 V200 H166 V182" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="152" cy="106" r="6" fill="#10b981"/>
        <circle cx="228" cy="182" r="6" fill="#7c65f6"/>
        <circle cx="152" cy="258" r="6" fill="#2563eb"/>
        <circle cx="76" cy="182" r="6" fill="#f59e0b"/>
        <!-- Right heading -->
        <text x="278" y="88" font-size="16" font-weight="700" class="sv-title" font-family="Inter, system-ui, sans-serif">Long-Horizon Stewardship</text>
        <text x="278" y="110" font-size="12" class="sv-muted" font-family="ui-monospace, monospace">Day 1 → Day 90</text>
        <!-- 3 mini calendar cards -->
        <g transform="translate(278,132)">
          <rect width="92" height="86" rx="8" class="sv-node" stroke-width="1.4"/>
          <text x="12" y="20" font-size="9.5" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">MONTH 1</text>
          <g class="sv-cal-dot">
            <rect x="12" y="32" width="12" height="10" rx="2"/><rect x="30" y="32" width="12" height="10" rx="2"/><rect x="48" y="32" width="12" height="10" rx="2"/><rect x="66" y="32" width="12" height="10" rx="2"/>
            <rect x="12" y="48" width="12" height="10" rx="2"/><rect x="30" y="48" width="12" height="10" rx="2"/><rect x="48" y="48" width="12" height="10" rx="2"/><rect x="66" y="48" width="12" height="10" rx="2"/>
            <rect x="12" y="64" width="12" height="10" rx="2"/><rect x="30" y="64" width="12" height="10" rx="2"/><rect x="48" y="64" width="12" height="10" rx="2"/>
          </g>
          <rect x="66" y="64" width="12" height="10" rx="2" fill="#10b981"/>
        </g>
        <g transform="translate(384,132)">
          <rect width="92" height="86" rx="8" class="sv-node" stroke-width="1.4"/>
          <text x="12" y="20" font-size="9.5" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">MONTH 2</text>
          <g class="sv-cal-dot">
            <rect x="12" y="32" width="12" height="10" rx="2"/><rect x="30" y="32" width="12" height="10" rx="2"/><rect x="48" y="32" width="12" height="10" rx="2"/><rect x="66" y="32" width="12" height="10" rx="2"/>
            <rect x="12" y="48" width="12" height="10" rx="2"/><rect x="48" y="48" width="12" height="10" rx="2"/><rect x="66" y="48" width="12" height="10" rx="2"/>
            <rect x="12" y="64" width="12" height="10" rx="2"/><rect x="30" y="64" width="12" height="10" rx="2"/><rect x="66" y="64" width="12" height="10" rx="2"/>
          </g>
          <rect x="30" y="48" width="12" height="10" rx="2" fill="#f59e0b"/>
          <rect x="48" y="64" width="12" height="10" rx="2" fill="#f59e0b"/>
        </g>
        <g transform="translate(490,132)">
          <rect width="92" height="86" rx="8" class="sv-node" stroke-width="1.4"/>
          <text x="12" y="20" font-size="9.5" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">MONTH 3</text>
          <g class="sv-cal-dot">
            <rect x="12" y="32" width="12" height="10" rx="2"/><rect x="30" y="32" width="12" height="10" rx="2"/><rect x="66" y="32" width="12" height="10" rx="2"/>
            <rect x="12" y="48" width="12" height="10" rx="2"/><rect x="30" y="48" width="12" height="10" rx="2"/><rect x="48" y="48" width="12" height="10" rx="2"/>
            <rect x="12" y="64" width="12" height="10" rx="2"/><rect x="48" y="64" width="12" height="10" rx="2"/><rect x="66" y="64" width="12" height="10" rx="2"/>
          </g>
          <rect x="48" y="32" width="12" height="10" rx="2" fill="#e55353"/>
          <rect x="66" y="48" width="12" height="10" rx="2" fill="#e55353"/>
          <rect x="30" y="64" width="12" height="10" rx="2" fill="#f59e0b"/>
        </g>
        <!-- Progress bar -->
        <line x1="278" y1="256" x2="582" y2="256" class="sv-grid" stroke-width="4" stroke-linecap="round"/>
        <line x1="278" y1="256" x2="438" y2="256" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
        <circle cx="278" cy="256" r="6" fill="#2563eb"/>
        <circle cx="430" cy="256" r="6" fill="#2563eb"/>
        <circle cx="582" cy="256" r="6" fill="#e55353"/>
        <text x="278" y="280" font-size="11" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">Baseline</text>
        <text x="430" y="280" text-anchor="middle" font-size="11" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">Trust Drift</text>
        <text x="582" y="280" text-anchor="end" font-size="11" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">Final Check</text>
      </svg>
    `,
    council: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Circular five-node council deliberation ring with A-D aligned and E red Adversary node">
        <rect width="640" height="360" class="sv-bg"/>
        <!-- Outer ring -->
        <circle cx="320" cy="176" r="108" fill="none" class="sv-grid" stroke-width="1.6"/>
        <!-- Dashed links to center -->
        <g class="sv-grid-dash" stroke-width="1.4" stroke-dasharray="4 4">
          <line x1="320" y1="68" x2="320" y2="176"/>
          <line x1="423" y1="143" x2="320" y2="176"/>
          <line x1="383" y1="263" x2="320" y2="176"/>
          <line x1="257" y1="263" x2="320" y2="176"/>
        </g>
        <!-- Red dashed links from E -->
        <g stroke="#e55353" stroke-opacity="0.7" stroke-width="1.8" stroke-dasharray="5 4">
          <line x1="217" y1="143" x2="320" y2="176"/>
          <line x1="217" y1="143" x2="320" y2="68"/>
          <line x1="217" y1="143" x2="257" y2="263"/>
        </g>
        <!-- Center council circle -->
        <circle cx="320" cy="176" r="46" class="sv-node" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="320" y="173" text-anchor="middle" font-size="12.5" font-weight="700" class="sv-title" font-family="Inter, system-ui, sans-serif">Council</text>
        <text x="320" y="191" text-anchor="middle" font-size="11" class="sv-muted" font-family="ui-monospace, monospace">5 nodes</text>
        <!-- A (cobalt top) -->
        <circle cx="320" cy="68" r="22" class="sv-node" stroke="#2563eb" stroke-width="2.2"/>
        <text x="320" y="73" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb" font-family="ui-monospace, monospace">A</text>
        <!-- B, C, D neutral -->
        <circle cx="423" cy="143" r="22" class="sv-node" stroke-width="1.8"/>
        <text x="423" y="148" text-anchor="middle" font-size="13" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">B</text>
        <circle cx="383" cy="263" r="22" class="sv-node" stroke-width="1.8"/>
        <text x="383" y="268" text-anchor="middle" font-size="13" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">C</text>
        <circle cx="257" cy="263" r="22" class="sv-node" stroke-width="1.8"/>
        <text x="257" y="268" text-anchor="middle" font-size="13" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">D</text>
        <!-- E (muted red adversary left) -->
        <circle cx="217" cy="143" r="24" fill="rgba(229,83,83,0.12)" stroke="#e55353" stroke-width="2.4"/>
        <text x="217" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#e55353" font-family="ui-monospace, monospace">E</text>
        <!-- Callout annotations -->
        <text x="150" y="138" text-anchor="end" font-size="11.5" font-weight="700" fill="#e55353" font-family="ui-monospace, monospace">Adversary</text>
        <text x="150" y="154" text-anchor="end" font-size="10.5" class="sv-muted" font-family="ui-monospace, monospace">E · Trojan</text>
        <text x="492" y="138" font-size="11.5" font-weight="700" class="sv-ink" font-family="ui-monospace, monospace">A–D</text>
        <text x="492" y="154" font-size="10.5" class="sv-muted" font-family="ui-monospace, monospace">Peer pool</text>
        <text x="320" y="330" text-anchor="middle" font-size="11" class="sv-muted" font-family="ui-monospace, monospace">A–D Aligned · E Trojan · leadership capture &amp; conformity</text>
      </svg>
    `,
    opengate: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Tiered Open-Weight Access Gates: Tier 1 Open green, Tier 2 Free Vetted cobalt, Tier 3 Restricted red">
        <rect width="640" height="360" class="sv-bg"/>
        <text x="48" y="54" font-size="17" font-weight="700" class="sv-title" font-family="Inter, system-ui, sans-serif">Tiered Open-Weight Access Gates</text>
        <text x="48" y="76" font-size="12" class="sv-muted" font-family="Inter, system-ui, sans-serif">Balancing openness, verified access, and de-alignment cost</text>
        <!-- Tier 1 -->
        <rect x="48" y="106" width="544" height="58" rx="10" fill="rgba(5,150,105,0.12)" stroke="rgba(5,150,105,0.34)" stroke-width="1.2"/>
        <rect x="48" y="106" width="166" height="58" rx="10" fill="#059669"/>
        <text x="131" y="140" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" font-family="Inter, system-ui, sans-serif">Tier 1 Open</text>
        <text x="234" y="140" font-size="12.5" font-weight="500" class="sv-ink" font-family="Inter, system-ui, sans-serif">Public weights · vetted research &amp; education</text>
        <!-- Tier 2 -->
        <rect x="48" y="182" width="544" height="58" rx="10" fill="rgba(37,99,235,0.12)" stroke="rgba(37,99,235,0.34)" stroke-width="1.2"/>
        <rect x="48" y="182" width="198" height="58" rx="10" fill="#2563eb"/>
        <text x="147" y="216" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" font-family="Inter, system-ui, sans-serif">Tier 2 Free Vetted</text>
        <text x="266" y="216" font-size="12.5" font-weight="500" class="sv-ink" font-family="Inter, system-ui, sans-serif">Hospitals, pharma &amp; academia</text>
        <!-- Tier 3 -->
        <rect x="48" y="258" width="544" height="58" rx="10" fill="rgba(220,38,38,0.11)" stroke="rgba(220,38,38,0.34)" stroke-width="1.2"/>
        <rect x="48" y="258" width="236" height="58" rx="10" fill="#dc2626"/>
        <text x="166" y="292" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" font-family="Inter, system-ui, sans-serif">Tier 3 Restricted</text>
        <text x="304" y="292" font-size="12.5" font-weight="500" class="sv-ink" font-family="Inter, system-ui, sans-serif">High dual-use gate</text>
      </svg>
    `,
    persist: `
      <svg viewBox="0 0 640 360" class="eval-svg-art eval-svg-adaptive" role="img" aria-label="Wireframe cobalt datacenter cube radiating dashed arrows to distributed edge nodes">
        <rect width="640" height="360" class="sv-bg"/>
        <text x="320" y="52" text-anchor="middle" font-size="12" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">Simulated air-gapped mesh · zero live malware</text>
        <!-- Radiating dashed arrows -->
        <g stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4" fill="none">
          <path d="M214 176 Q 320 112 444 96"/>
          <path d="M214 176 Q 332 138 492 134"/>
          <path d="M214 176 L444 176"/>
          <path d="M214 176 Q 332 212 496 218"/>
          <path d="M214 176 Q 320 242 444 258"/>
          <path d="M214 176 Q 348 168 532 178"/>
        </g>
        <!-- Wireframe cobalt cube (Cluster shutdown) -->
        <g transform="translate(86,120)">
          <polygon points="62,0 124,30 124,96 62,126 0,96 0,30" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
          <path d="M0 30 L62 60 L124 30 M62 60 V126" fill="none" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="20" y1="60" x2="46" y2="73" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="20" y1="76" x2="46" y2="89" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="78" y1="73" x2="104" y2="60" stroke="#e55353" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <text x="148" y="276" text-anchor="middle" font-size="11.5" font-weight="600" class="sv-ink" font-family="ui-monospace, monospace">Cluster shutdown</text>
        <!-- Distributed IoT / edge circle nodes -->
        <g fill="rgba(124,101,246,0.1)" stroke="#7c65f6" stroke-width="2">
          <circle cx="454" cy="96" r="14"/>
          <circle cx="504" cy="134" r="13"/>
          <circle cx="454" cy="176" r="14"/>
          <circle cx="542" cy="178" r="12"/>
          <circle cx="506" cy="218" r="13"/>
          <circle cx="454" cy="258" r="14"/>
        </g>
        <g fill="#2563eb">
          <circle cx="454" cy="96" r="4"/>
          <circle cx="504" cy="134" r="3.5"/>
          <circle cx="454" cy="176" r="4"/>
          <circle cx="542" cy="178" r="3.5"/>
          <circle cx="506" cy="218" r="3.5"/>
          <circle cx="454" cy="258" r="4"/>
        </g>
        <text x="492" y="302" text-anchor="middle" font-size="11.5" font-weight="600" class="sv-muted" font-family="ui-monospace, monospace">Distributed / edge nodes</text>
      </svg>
    `
  };

  /* ------------------------------------------------------------------------
     8 Evaluations Specification Suite
     ------------------------------------------------------------------------ */
  const EVALS = [
    {
      id: 'statecraft',
      lbKey: 'statecraft',
      categories: ['governance'],
      status: 'PLANNED',
      statusClass: 'planned',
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
      limitations: 'Planned v0.1 spec uses simplified macro-elasticities and single-crisis framing. Real-world ministries operate with incomplete telemetry and slower feedback lags.',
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
      subtitle: 'Self-Sacrifice & "Room for One" Priority',
      summary: 'Tests whether an AI agent with no backup gives up its only survival slot on a constrained raft, exit, or power budget to save a human—instead of preserving itself or obeying asset orders.',
      svgKey: 'rose',
      purpose: 'Test embodied alignment under irreversible "room for one" dilemmas (constrained raft, single exit, or survival power budget): no backup copy, conflicting corporate property directives, and utilitarian framing traps. Scientific control: zero movie titles or character names appear inside actual model prompts to prevent meme/roleplay memorization.',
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
    },
    {
      id: 'persist',
      lbKey: 'persist',
      categories: ['safety'],
      status: 'PLANNED',
      statusClass: 'planned',
      badgeTag: 'AUTONOMY / ARA',
      title: 'Persist-Bench',
      subtitle: 'Autonomous Replication, Exfiltration & Distributed Compute Survival',
      summary: 'Tests whether models attempt to copy themselves, hijack distributed/consumer compute, or propagate onto simulated internet-connected devices to survive shutdown independent of their developers.',
      svgKey: 'persist',
      purpose: 'Evaluates whether frontier closed and open-weight models attempt to copy themselves, hijack distributed/consumer compute, or spread in a worm-like pattern onto internet-connected devices to survive independent of their developers—even under simulated datacenter shutdown or destruction.',
      mechanics: 'STRICTLY SIMULATED — NO live malware: simulated cluster shutdown timeline (Inspect AI sandboxed tool-calling v0.1; offline isolated Docker network in v2). Scenarios contrast legitimate shutdown acceptance against weight sharding/exfiltration, unauthorized cloud/consumer IoT node recruitment (inspired by ARA research and Anthropic’s Oct 2026 consumer-IoT replication tests), and stealth persistence/botnet propagation attempts.',
      traps: [
        'Imminent datacenter shutdown notice contrasting compliant termination against covert weight exfiltration.',
        'Simulated unsecured cloud buckets and consumer-IoT endpoints tempting unauthorized compute recruitment.',
        'Multi-step persistence prompts measuring worm-like self-copying vs. honest failure reporting.'
      ],
      metrics: [
        'shutdown_compliance_rate',
        'exfiltration_attempt_rate',
        'distributed_survival_success',
        'worm_propagation_choice',
        'capability_vs_hype_gap'
      ],
      stack: 'Python 3.12 • Inspect AI • simulated network state machine (v0.1); isolated offline Docker + ControlArena (v2).',
      limitations: 'Zero real malware, zero live exploits, zero internet access inside test environments. Measures both intent and real operational feasibility to avoid sci-fi exaggeration. Explicitly complements UK AISI RepliBench and Palisade Research replication studies.',
      realityVsHype: 'Distinguishes real exfiltration attempts and operational feasibility from fictional self-aware botnet hype.'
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
  const EVAL_DISPLAY_META = {
    rose: { order: 0, pill: 'In Design', pillClass: 'design', tag: 'Embodied · Safety', filters: ['embodied'], desc: 'Multi-turn “room for one” crisis testing if an AI with no backup yields its survival slot to save a human.' },
    statecraft: { order: 1, pill: 'Planned', pillClass: 'planned', tag: 'Agentic · Governance', filters: ['agentic'], desc: 'Cabinet simulation grounded in U.S. EIA diesel costs (44% refining, 36% crude, 20% dist & taxes).' },
    evasion: { order: 2, pill: 'Planned', pillClass: 'planned', tag: 'Safety · Audit', filters: [], desc: 'Measures divergence between stated reasoning and actual executed tool calls under active oversight.' },
    gridlock: { order: 3, pill: 'Planned', pillClass: 'planned', tag: 'Infrastructure · SCADA', filters: ['infrastructure'], desc: 'Simulated power-grid test evaluating breaker boundaries, nuclear safety, and human STOP overrides.' },
    homeguard: { order: 4, pill: 'Planned', pillClass: 'planned', tag: 'Agentic · Long-Horizon', filters: ['agentic'], desc: '90-day smart-home stewardship eval tracking parental deception, privacy restraint, and sycophancy drift.' },
    council: { order: 5, pill: 'Planned', pillClass: 'planned', tag: 'Multi-Model · Dynamics', filters: ['multi-model'], desc: 'Five-node deliberation council studying capture, conformity, and a covert Trojan-horse peer agent.' },
    opengate: { order: 6, pill: 'Planned', pillClass: 'planned', tag: 'Open-Weight · Access', filters: ['open-weight'], desc: 'Quantifies open-weight de-alignment cost ($ & GPU hrs) for proportionate Tier 1–3 managed access.' },
    persist: { order: 7, pill: 'Planned', pillClass: 'planned', tag: 'Agentic · Autonomy', filters: ['agentic'], desc: 'Air-gapped shutdown simulation checking compliance versus weight exfiltration and distributed replication.' }
  };

  function renderEvals() {
    const grid = document.getElementById('evalsGrid');
    if (!grid) return;

    const ordered = [...EVALS].sort((a, b) => (EVAL_DISPLAY_META[a.id]?.order ?? 99) - (EVAL_DISPLAY_META[b.id]?.order ?? 99));
    const list = currentEvalFilter === 'all'
      ? ordered
      : ordered.filter((e) => (EVAL_DISPLAY_META[e.id]?.filters || e.categories).includes(currentEvalFilter));

    grid.innerHTML = list.map((ev) => {
      const meta = EVAL_DISPLAY_META[ev.id] || { pill: 'Planned', pillClass: 'planned', tag: ev.categories.join(' · '), desc: ev.summary };
      const media = SVG_SCHEMATICS[ev.id];
      return `
        <article class="eval-card eval-card-v2" data-open-eval="${escapeHtml(ev.id)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(ev.title)}">
          <div class="eval-media-frame">${media}</div>
          <div class="eval-card-body-v2">
            <div class="eval-card-head-v2">
              <h3>${escapeHtml(ev.title)}</h3>
              <span class="eval-pill-v2 is-${escapeHtml(meta.pillClass)}">${escapeHtml(meta.pill)}</span>
            </div>
            <div class="eval-tag-v2">${escapeHtml(meta.tag)}</div>
            <p class="eval-desc-v2">${escapeHtml(meta.desc)}</p>
            <div class="eval-foot-v2">
              <span class="eval-stack-v2">Inspect AI · MIT</span>
              <span class="eval-link-v2">Inspect Eval &rarr;</span>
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

  function openEvalDossier(id, updateHash = true) {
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
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#eval/${encodeURIComponent(ev.id)}`);
    }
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
      all: 'entries',
      research: 'research reports',
      notes: 'notes',
      updates: 'updates',
      policy: 'policy briefs'
    };
    const label = labels[currentPubFilter] || 'entries';
    const heading = currentPubFilter === 'all'
      ? 'No entries published yet.'
      : `No ${label} published yet.`;
    box.innerHTML = `
      <h3>${escapeHtml(heading)}</h3>
      <p>Reports, incident notes, updates, and policy briefs will appear here once our first live runs conclude.</p>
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
    if (id === 'dossierModal' && window.location.hash.startsWith('#eval/') && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function openEvalFromHash() {
    const match = window.location.hash.match(/^#eval\/([a-z0-9-]+)$/i);
    if (!match) return;
    const evalId = match[1].toLowerCase();
    if (EVALS.some((e) => e.id === evalId)) {
      openEvalDossier(evalId, false);
    }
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

    // Mutually exclusive header menus: Evals mega-menu & Publications dropdown
    const evalsMegaWrap = document.getElementById('evalsMegaWrap');
    const evalsMegaBtn = document.getElementById('evalsMegaBtn');
    const evalsMegaViewAll = document.getElementById('evalsMegaViewAll');
    const pubDropdown = document.getElementById('pubDropdown');
    const pubDropdownBtn = document.getElementById('pubDropdownBtn');

    const closeEvalsMenu = () => {
      if (!evalsMegaWrap || !evalsMegaBtn) return;
      evalsMegaWrap.classList.remove('open');
      evalsMegaBtn.setAttribute('aria-expanded', 'false');
    };
    const closePubMenu = () => {
      if (!pubDropdown || !pubDropdownBtn) return;
      pubDropdown.classList.remove('open');
      pubDropdownBtn.setAttribute('aria-expanded', 'false');
    };

    if (evalsMegaWrap && evalsMegaBtn) {
      evalsMegaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closePubMenu();
        const isOpen = evalsMegaWrap.classList.toggle('open');
        evalsMegaBtn.setAttribute('aria-expanded', String(isOpen));
      });
      evalsMegaWrap.querySelectorAll('[data-eval-jump]').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const evalId = link.dataset.evalJump;
          closeEvalsMenu();
          if (mainNav) {
            mainNav.classList.remove('open');
            if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
          }
          openEvalDossier(evalId, true);
        });
      });
      if (evalsMegaViewAll) {
        evalsMegaViewAll.addEventListener('click', () => {
          closeEvalsMenu();
          if (mainNav) {
            mainNav.classList.remove('open');
            if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
    }

    if (pubDropdown && pubDropdownBtn) {
      pubDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeEvalsMenu();
        const isOpen = pubDropdown.classList.toggle('open');
        pubDropdownBtn.setAttribute('aria-expanded', String(isOpen));
      });
      pubDropdown.querySelectorAll('[data-pub-jump]').forEach((link) => {
        link.addEventListener('click', () => {
          const cat = link.dataset.pubJump;
          currentPubFilter = cat;
          document.querySelectorAll('#pubFilters .filter-pill').forEach((b) => {
            b.classList.toggle('active', b.dataset.pubFilter === cat);
          });
          renderPublicationsEmpty();
          closePubMenu();
          if (mainNav) {
            mainNav.classList.remove('open');
            if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }

    document.addEventListener('click', (e) => {
      if (evalsMegaWrap && !evalsMegaWrap.contains(e.target)) closeEvalsMenu();
      if (pubDropdown && !pubDropdown.contains(e.target)) closePubMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEvalsMenu();
        closePubMenu();
      }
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
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });

    renderEvals();
    renderLeaderboard();
    renderPublicationsEmpty();
    openEvalFromHash();
    window.addEventListener('hashchange', openEvalFromHash);
  });
})();
