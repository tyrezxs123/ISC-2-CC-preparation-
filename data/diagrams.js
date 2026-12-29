/* Theme-aware inline SVG diagrams for ISC2 CC Study Hub (Sept 2026 Blueprint) */
window.ISC2Diagrams = {
  examBlueprint: {
    title: 'ISC2 CC Exam Blueprint (Effective Sept 1, 2026) & CAT Flow',
    svg: `<svg viewBox="0 0 920 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ISC2 CC Exam Domain Weights and CAT Adaptive Flow">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 13px; font-weight: 600; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11.5px; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .val { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 700; }
      </style>
      <!-- Left panel: Domain weights -->
      <rect x="10" y="10" width="530" height="320" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Official Domain Weights (Sept 1, 2026 Refresh)</text>
      <text x="32" y="61" class="lbl-sm">AI security concepts are woven across all 5 domains</text>

      <!-- Bar 1: D1 24% -->
      <text x="32" y="102" class="lbl">D1 · Security Principles</text>
      <rect x="250" y="84" width="260" height="26" rx="6" fill="var(--svg-track)"/>
      <rect x="250" y="84" width="249" height="26" rx="6" fill="#06b6d4"/>
      <text x="488" y="101" text-anchor="end" class="val">24.0%</text>

      <!-- Bar 2: D2 17.3% -->
      <text x="32" y="148" class="lbl">D2 · Security Governance</text>
      <rect x="250" y="130" width="260" height="26" rx="6" fill="var(--svg-track)"/>
      <rect x="250" y="130" width="180" height="26" rx="6" fill="#8b5cf6"/>
      <text x="420" y="147" text-anchor="end" class="val">17.3%</text>

      <!-- Bar 3: D3 20% -->
      <text x="32" y="194" class="lbl">D3 · IAM Concepts</text>
      <rect x="250" y="176" width="260" height="26" rx="6" fill="var(--svg-track)"/>
      <rect x="250" y="176" width="208" height="26" rx="6" fill="#10b981"/>
      <text x="448" y="193" text-anchor="end" class="val">20.0%</text>

      <!-- Bar 4: D4 21.3% -->
      <text x="32" y="240" class="lbl">D4 · Networking &amp; Cloud</text>
      <rect x="250" y="222" width="260" height="26" rx="6" fill="var(--svg-track)"/>
      <rect x="250" y="222" width="222" height="26" rx="6" fill="#f59e0b"/>
      <text x="462" y="239" text-anchor="end" class="val">21.3%</text>

      <!-- Bar 5: D5 17.3% -->
      <text x="32" y="286" class="lbl">D5 · SecOps &amp; Incident Resp.</text>
      <rect x="250" y="268" width="260" height="26" rx="6" fill="var(--svg-track)"/>
      <rect x="250" y="268" width="180" height="26" rx="6" fill="#f43f5e"/>
      <text x="420" y="285" text-anchor="end" class="val">17.3%</text>

      <text x="250" y="314" class="lbl-sm">Scale: 0% to 25%  ·  Totals 99.9% due to rounding</text>

      <!-- Right panel: CAT Flow -->
      <rect x="560" y="10" width="350" height="320" rx="14" class="bg-panel"/>
      <text x="582" y="42" class="hdr">CAT Adaptive Exam Flow</text>
      <text x="582" y="61" class="lbl-sm">2 Hours  ·  100–125 Questions  ·  No Backtracking</text>

      <rect x="585" y="84" width="300" height="44" rx="10" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" stroke-width="1.5"/>
      <text x="735" y="103" text-anchor="middle" class="lbl">1. Start at Medium Difficulty</text>
      <text x="735" y="119" text-anchor="middle" class="lbl-sm">Correct → Harder  ·  Wrong → Easier</text>

      <line x1="735" y1="128" x2="735" y2="152" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="730,148 740,148 735,156" fill="var(--text-muted)"/>

      <rect x="585" y="158" width="300" height="44" rx="10" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="1.5"/>
      <text x="735" y="177" text-anchor="middle" class="lbl">2. Click Next = Locked Forever</text>
      <text x="735" y="193" text-anchor="middle" class="lbl-sm">Cannot go back, skip, or review answers</text>

      <line x1="735" y1="202" x2="735" y2="226" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="730,222 740,222 735,230" fill="var(--text-muted)"/>

      <rect x="585" y="232" width="142" height="72" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.5"/>
      <text x="656" y="256" text-anchor="middle" class="lbl">100 Qs Stop</text>
      <text x="656" y="274" text-anchor="middle" class="lbl-sm">Algorithm confident</text>
      <text x="656" y="290" text-anchor="middle" class="lbl-sm">Pass ≥ 700 / Fail</text>

      <rect x="743" y="232" width="142" height="72" rx="10" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="814" y="256" text-anchor="middle" class="lbl">101–125 Qs</text>
      <text x="814" y="274" text-anchor="middle" class="lbl-sm">Near passing line</text>
      <text x="814" y="290" text-anchor="middle" class="lbl-sm">Still in the game!</text>
    </svg>`
  },

  ciaDefense: {
    title: 'CIA Triad (+ AAA / Non-Repudiation) & Defense-in-Depth Layers',
    svg: `<svg viewBox="0 0 920 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CIA Triad and Defense in Depth diagram">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 13px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11px; }
        .ring-lbl { font-family: system-ui, -apple-system, sans-serif; font-size: 11px; font-weight: 700; fill: var(--text-primary); }
      </style>

      <!-- Left: CIA Triad -->
      <rect x="10" y="10" width="440" height="360" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">CIA Triad + AAA &amp; Non-Repudiation</text>
      <text x="32" y="60" class="lbl-sm">Core security properties mapped to controls &amp; threats</text>

      <!-- Outer ring: AAA + Non-Repudiation -->
      <circle cx="230" cy="222" r="130" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="6,5"/>
      <rect x="165" y="79" width="130" height="24" rx="12" fill="var(--bg-card)" stroke="var(--border)"/>
      <text x="230" y="95" text-anchor="middle" class="lbl-sm">Authentication · Authz</text>
      <rect x="145" y="338" width="170" height="24" rx="12" fill="var(--bg-card)" stroke="var(--border)"/>
      <text x="230" y="354" text-anchor="middle" class="lbl-sm">Accounting · Non-Repudiation</text>

      <!-- Triangle edges -->
      <polygon points="230,132 130,295 330,295" fill="rgba(6,182,212,0.08)" stroke="#06b6d4" stroke-width="2.5"/>

      <!-- Center: Data/AI -->
      <circle cx="230" cy="238" r="34" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="230" y="235" text-anchor="middle" class="lbl">Assets</text>
      <text x="230" y="250" text-anchor="middle" class="lbl-sm">&amp; AI Data</text>

      <!-- C Node -->
      <circle cx="230" cy="134" r="24" fill="#06b6d4"/>
      <text x="230" y="139" text-anchor="middle" fill="#fff" font-size="16" font-weight="800" font-family="system-ui">C</text>
      <text x="270" y="131" class="lbl">Confidentiality</text>
      <text x="270" y="146" class="lbl-sm">Encryption, ACLs, MFA</text>

      <!-- I Node -->
      <circle cx="130" cy="295" r="24" fill="#10b981"/>
      <text x="130" y="300" text-anchor="middle" fill="#fff" font-size="16" font-weight="800" font-family="system-ui">I</text>
      <text x="34" y="294" class="lbl">Integrity</text>
      <text x="34" y="309" class="lbl-sm">Hashing, Signatures</text>
      <text x="34" y="323" class="lbl-sm">(Stops AI poisoning)</text>

      <!-- A Node -->
      <circle cx="330" cy="295" r="24" fill="#f59e0b"/>
      <text x="330" y="300" text-anchor="middle" fill="#fff" font-size="16" font-weight="800" font-family="system-ui">A</text>
      <text x="360" y="294" class="lbl">Availability</text>
      <text x="360" y="309" class="lbl-sm">Backups, Redundancy</text>
      <text x="360" y="323" class="lbl-sm">(Fights DDoS/outage)</text>

      <!-- Right: Defense in Depth -->
      <rect x="470" y="10" width="440" height="360" rx="14" class="bg-panel"/>
      <text x="492" y="42" class="hdr">Defense-in-Depth (Layered Security)</text>
      <text x="492" y="60" class="lbl-sm">If one layer fails, the next layer still stops the threat</text>

      <!-- Concentric rounded layers -->
      <rect x="505" y="76" width="370" height="274" rx="22" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.5"/>
      <text x="690" y="96" text-anchor="middle" class="ring-lbl">1. Policies, Procedures &amp; Awareness (Admin)</text>

      <rect x="530" y="106" width="320" height="226" rx="20" fill="rgba(100,116,139,0.18)" stroke="var(--text-muted)" stroke-width="1.5"/>
      <text x="690" y="126" text-anchor="middle" class="ring-lbl">2. Physical (Fences, Locks, Mantraps, CCTV)</text>

      <rect x="555" y="136" width="270" height="178" rx="18" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="1.5"/>
      <text x="690" y="156" text-anchor="middle" class="ring-lbl">3. Perimeter (Firewalls, NIPS, VPN, WAF)</text>

      <rect x="580" y="166" width="220" height="130" rx="16" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="690" y="186" text-anchor="middle" class="ring-lbl">4. Internal Network (VLANs, NAC)</text>

      <rect x="605" y="196" width="170" height="82" rx="14" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/>
      <text x="690" y="216" text-anchor="middle" class="ring-lbl">5. Host &amp; App (EDR, Patch)</text>

      <rect x="635" y="226" width="110" height="36" rx="10" fill="#06b6d4"/>
      <text x="690" y="249" text-anchor="middle" fill="#fff" font-size="12" font-weight="800" font-family="system-ui">6. DATA &amp; AI</text>
    </svg>`
  },

  governanceRtoRpo: {
    title: 'Governance Document Hierarchy & BC/DR Recovery Timeline (RPO vs. RTO)',
    svg: `<svg viewBox="0 0 920 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Governance pyramid and RPO RTO timeline">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 12.5px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11px; }
        .wht { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 700; }
      </style>

      <!-- Left: Governance Hierarchy Pyramid -->
      <rect x="10" y="10" width="400" height="320" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Governance Document Hierarchy</text>
      <text x="32" y="60" class="lbl-sm">Top-down authority: broad intent → exact steps</text>

      <!-- Policy -->
      <polygon points="210,82 285,134 135,134" fill="#8b5cf6"/>
      <text x="210" y="122" text-anchor="middle" class="wht">POLICY</text>
      <text x="296" y="114" class="lbl">Mandatory</text>
      <text x="296" y="128" class="lbl-sm">High-level "What/Why"</text>

      <!-- Standard -->
      <polygon points="130,142 290,142 320,192 100,192" fill="#06b6d4"/>
      <text x="210" y="172" text-anchor="middle" class="wht">STANDARD</text>
      <text x="324" y="166" class="lbl">Mandatory</text>
      <text x="324" y="180" class="lbl-sm">e.g. AES-256, 14-char</text>

      <!-- Procedure -->
      <polygon points="95,200 325,200 355,250 65,250" fill="#10b981"/>
      <text x="210" y="230" text-anchor="middle" class="wht">PROCEDURE</text>
      <text x="358" y="220" class="lbl">Mandatory</text>
      <text x="358" y="234" class="lbl-sm">Step-by-step</text>
      <text x="358" y="247" class="lbl-sm">"How-to"</text>

      <!-- Guideline -->
      <polygon points="60,258 360,258 386,308 34,308" fill="#f59e0b"/>
      <text x="210" y="288" text-anchor="middle" class="wht">GUIDELINE (Recommended / Optional)</text>

      <!-- Right: RPO vs RTO Timeline -->
      <rect x="430" y="10" width="480" height="320" rx="14" class="bg-panel"/>
      <text x="452" y="42" class="hdr">BC/DR Timeline: RPO vs. RTO</text>
      <text x="452" y="60" class="lbl-sm">Look backward for Data Loss (RPO) · Look forward for Downtime (RTO)</text>

      <!-- Main timeline line -->
      <line x1="468" y1="185" x2="872" y2="185" stroke="var(--text-muted)" stroke-width="4" stroke-linecap="round"/>
      <polygon points="868,178 882,185 868,192" fill="var(--text-muted)"/>

      <!-- RPO Zone -->
      <rect x="505" y="170" width="160" height="30" rx="6" fill="rgba(6,182,212,0.25)" stroke="#06b6d4" stroke-width="1.5"/>
      <text x="585" y="189" text-anchor="middle" class="lbl" fill="#06b6d4">RPO</text>
      <text x="585" y="128" text-anchor="middle" class="lbl">Max Data Loss</text>
      <text x="585" y="144" text-anchor="middle" class="lbl-sm">("Point in time" backup)</text>
      <text x="585" y="159" text-anchor="middle" class="lbl-sm">e.g. 15 minutes ago</text>
      <line x1="505" y1="115" x2="505" y2="165" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="3,3"/>

      <!-- RTO Zone -->
      <rect x="665" y="170" width="165" height="30" rx="6" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-width="1.5"/>
      <text x="748" y="189" text-anchor="middle" class="lbl" fill="#f43f5e">RTO</text>
      <text x="748" y="128" text-anchor="middle" class="lbl">Max Downtime</text>
      <text x="748" y="144" text-anchor="middle" class="lbl-sm">("Time to restore")</text>
      <text x="748" y="159" text-anchor="middle" class="lbl-sm">e.g. within 4 hours</text>
      <line x1="830" y1="115" x2="830" y2="165" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="3,3"/>

      <!-- Markers -->
      <circle cx="505" cy="185" r="8" fill="#06b6d4"/>
      <text x="505" y="218" text-anchor="middle" class="lbl">Last Backup</text>
      <text x="505" y="233" text-anchor="middle" class="lbl-sm">Healthy snapshot</text>

      <circle cx="665" cy="185" r="10" fill="#f43f5e"/>
      <text x="665" y="218" text-anchor="middle" class="lbl">DISASTER</text>
      <text x="665" y="233" text-anchor="middle" class="lbl-sm">Outage starts (t=0)</text>

      <circle cx="830" cy="185" r="8" fill="#10b981"/>
      <text x="830" y="218" text-anchor="middle" class="lbl">Restored</text>
      <text x="830" y="233" text-anchor="middle" class="lbl-sm">Service back online</text>

      <!-- Site summary bar -->
      <rect x="456" y="258" width="428" height="52" rx="10" fill="var(--bg-card)" stroke="var(--border)"/>
      <text x="670" y="279" text-anchor="middle" class="lbl">Faster RTO / RPO → Higher Cost</text>
      <text x="670" y="297" text-anchor="middle" class="lbl-sm">Cold Site (weeks, cheapest)  &lt;  Warm Site (days)  &lt;  Hot Site (minutes/real-time, priciest)</text>
    </svg>`
  },

  iamLifecycleMantrap: {
    title: 'Identity Lifecycle & Physical Access Control Vestibule (Mantrap)',
    svg: `<svg viewBox="0 0 920 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Identity Lifecycle and Mantrap diagram">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 12.5px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11px; }
        .wht { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 700; }
      </style>

      <!-- Left: Identity Lifecycle -->
      <rect x="10" y="10" width="430" height="300" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Identity Lifecycle (Account Management)</text>
      <text x="32" y="60" class="lbl-sm">Prevent orphaned accounts &amp; privilege creep</text>

      <!-- Nodes -->
      <rect x="42" y="105" width="150" height="62" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>
      <text x="117" y="131" text-anchor="middle" class="lbl">1. Provisioning</text>
      <text x="117" y="148" text-anchor="middle" class="lbl-sm">HR onboarding → Create</text>
      <text x="117" y="161" text-anchor="middle" class="lbl-sm">Least-privilege access</text>

      <rect x="256" y="105" width="150" height="62" rx="12" fill="rgba(6,182,212,0.16)" stroke="#06b6d4" stroke-width="2"/>
      <text x="331" y="131" text-anchor="middle" class="lbl">2. Review &amp; Update</text>
      <text x="331" y="148" text-anchor="middle" class="lbl-sm">Quarterly audits</text>
      <text x="331" y="161" text-anchor="middle" class="lbl-sm">Role change → adjust</text>

      <rect x="148" y="218" width="156" height="62" rx="12" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2"/>
      <text x="226" y="244" text-anchor="middle" class="lbl">3. Deprovisioning</text>
      <text x="226" y="261" text-anchor="middle" class="lbl-sm">Resign / Exit → Revoke</text>
      <text x="226" y="274" text-anchor="middle" class="lbl-sm">Disable VPN, cloud, badge</text>

      <!-- Arrows -->
      <line x1="194" y1="136" x2="248" y2="136" stroke="var(--text-muted)" stroke-width="2.5"/>
      <polygon points="244,130 255,136 244,142" fill="var(--text-muted)"/>

      <path d="M 331 169 Q 331 249 310 249" fill="none" stroke="var(--text-muted)" stroke-width="2.5"/>
      <polygon points="314,243 304,249 314,255" fill="var(--text-muted)"/>

      <path d="M 146 249 Q 117 249 117 175" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,4"/>
      <polygon points="111,179 117,168 123,179" fill="var(--text-muted)"/>
      <text x="80" y="210" text-anchor="middle" class="lbl-sm">Rehire</text>

      <!-- Right: Physical Access Control Vestibule (Mantrap) -->
      <rect x="460" y="10" width="450" height="300" rx="14" class="bg-panel"/>
      <text x="482" y="42" class="hdr">Access Control Vestibule (Mantrap)</text>
      <text x="482" y="60" class="lbl-sm">Preventive physical control designed to STOP tailgating</text>

      <!-- Lobby -->
      <rect x="485" y="110" width="90" height="120" rx="10" fill="rgba(100,116,139,0.16)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="530" y="166" text-anchor="middle" class="lbl">Public</text>
      <text x="530" y="182" text-anchor="middle" class="lbl-sm">Lobby</text>

      <!-- Door 1 -->
      <rect x="578" y="138" width="16" height="64" rx="3" fill="#06b6d4"/>
      <text x="586" y="128" text-anchor="middle" class="lbl-sm">Door 1</text>
      <text x="586" y="220" text-anchor="middle" class="lbl-sm">Badge</text>

      <!-- Interlocked Chamber -->
      <rect x="598" y="102" width="174" height="136" rx="12" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,3"/>
      <text x="685" y="132" text-anchor="middle" class="lbl">Interlocked Chamber</text>
      <text x="685" y="156" text-anchor="middle" class="lbl-sm">Only ONE door can</text>
      <text x="685" y="172" text-anchor="middle" class="lbl-sm">be open at a time!</text>
      <text x="685" y="196" text-anchor="middle" class="lbl-sm">Weight/Optical sensor</text>
      <text x="685" y="212" text-anchor="middle" class="lbl-sm">verifies 1 person only</text>

      <!-- Door 2 -->
      <rect x="776" y="138" width="16" height="64" rx="3" fill="#10b981"/>
      <text x="784" y="128" text-anchor="middle" class="lbl-sm">Door 2</text>
      <text x="784" y="220" text-anchor="middle" class="lbl-sm">Biometric</text>

      <!-- Data Center -->
      <rect x="795" y="110" width="94" height="120" rx="10" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.5"/>
      <text x="842" y="166" text-anchor="middle" class="lbl">Data</text>
      <text x="842" y="182" text-anchor="middle" class="lbl">Center</text>

      <rect x="485" y="256" width="404" height="36" rx="8" fill="var(--bg-card)" stroke="var(--border)"/>
      <text x="687" y="279" text-anchor="middle" class="lbl-sm">Signs &amp; lighting = Deterrent · CCTV = Detective · Mantrap = Preventive</text>
    </svg>`
  },

  networkDmz: {
    title: 'Network Segmentation, DMZ (Screened Subnet) & Inline NIPS vs. Passive NIDS',
    svg: `<svg viewBox="0 0 920 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Network Segmentation DMZ Architecture">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 12.5px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11px; }
        .wht { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 11.5px; font-weight: 700; }
      </style>
      <rect x="10" y="10" width="900" height="320" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Secure Enterprise Network Architecture (DMZ / Screened Subnet)</text>
      <text x="32" y="60" class="lbl-sm">Separates untrusted internet traffic from sensitive internal databases and Active Directory</text>

      <!-- Main flow line -->
      <line x1="125" y1="158" x2="770" y2="158" stroke="var(--text-muted)" stroke-width="3"/>

      <!-- Internet Cloud -->
      <rect x="30" y="114" width="102" height="88" rx="16" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2"/>
      <text x="81" y="152" text-anchor="middle" class="lbl">Internet</text>
      <text x="81" y="170" text-anchor="middle" class="lbl-sm">(Untrusted)</text>
      <text x="81" y="186" text-anchor="middle" class="lbl-sm">+ Remote VPN</text>

      <!-- External Firewall + NIPS -->
      <rect x="165" y="106" width="106" height="104" rx="10" fill="#f43f5e"/>
      <text x="218" y="138" text-anchor="middle" class="wht">External</text>
      <text x="218" y="154" text-anchor="middle" class="wht">Firewall</text>
      <rect x="177" y="168" width="82" height="28" rx="6" fill="rgba(0,0,0,0.28)"/>
      <text x="218" y="186" text-anchor="middle" class="wht">NIPS (Inline)</text>
      <text x="218" y="232" text-anchor="middle" class="lbl-sm">Actively DROPS</text>
      <text x="218" y="246" text-anchor="middle" class="lbl-sm">bad packets</text>

      <!-- DMZ Box -->
      <rect x="305" y="88" width="210" height="142" rx="14" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,3"/>
      <text x="410" y="109" text-anchor="middle" class="lbl" fill="#f59e0b">DMZ / Screened Subnet</text>
      <rect x="322" y="124" width="176" height="40" rx="8" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="410" y="142" text-anchor="middle" class="lbl">Public Web Server</text>
      <text x="410" y="156" text-anchor="middle" class="lbl-sm">HTTPS (443)</text>
      <rect x="322" y="176" width="176" height="40" rx="8" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="410" y="194" text-anchor="middle" class="lbl">Email Relay / DNS</text>
      <text x="410" y="208" text-anchor="middle" class="lbl-sm">External-facing only</text>

      <!-- Internal Firewall -->
      <rect x="548" y="106" width="96" height="104" rx="10" fill="#06b6d4"/>
      <text x="596" y="148" text-anchor="middle" class="wht">Internal</text>
      <text x="596" y="164" text-anchor="middle" class="wht">Firewall</text>
      <text x="596" y="184" text-anchor="middle" class="wht">Strict ACL</text>

      <!-- Internal LAN -->
      <rect x="676" y="88" width="212" height="142" rx="14" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
      <text x="782" y="109" text-anchor="middle" class="lbl" fill="#10b981">Internal Trusted LAN</text>
      <rect x="692" y="124" width="180" height="40" rx="8" fill="var(--bg-card)" stroke="#10b981" stroke-width="1.5"/>
      <text x="782" y="142" text-anchor="middle" class="lbl">Database &amp; App Servers</text>
      <text x="782" y="156" text-anchor="middle" class="lbl-sm">Customer PII · Zero Trust</text>
      <rect x="692" y="176" width="180" height="40" rx="8" fill="var(--bg-card)" stroke="#10b981" stroke-width="1.5"/>
      <text x="782" y="194" text-anchor="middle" class="lbl">Active Directory &amp; Staff</text>
      <text x="782" y="208" text-anchor="middle" class="lbl-sm">VLAN segmented</text>

      <!-- Passive NIDS Tap -->
      <line x1="660" y1="158" x2="660" y2="262" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="4,3"/>
      <rect x="530" y="262" width="260" height="48" rx="10" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="1.8"/>
      <text x="660" y="282" text-anchor="middle" class="lbl">NIDS (Passive TAP) → SIEM</text>
      <text x="660" y="299" text-anchor="middle" class="lbl-sm">Monitors copy of traffic · Alerts ONLY (does not block)</text>

      <!-- AI/Cloud note -->
      <rect x="30" y="262" width="465" height="48" rx="10" fill="var(--bg-card)" stroke="var(--border)"/>
      <text x="262" y="282" text-anchor="middle" class="lbl">Connecting to External Cloud / LLM APIs</text>
      <text x="262" y="299" text-anchor="middle" class="lbl-sm">Always route through encrypted TLS + DLP inspection + API least privilege</text>
    </svg>`
  },

  cloudSharedResp: {
    title: 'Cloud Shared Responsibility Model (On-Premises vs. IaaS vs. PaaS vs. SaaS)',
    svg: `<svg viewBox="0 0 920 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cloud Shared Responsibility Model Matrix">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .col { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 13px; font-weight: 700; }
        .rowlbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 600; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 11px; }
        .cell-txt { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 11.5px; font-weight: 700; }
      </style>
      <rect x="10" y="10" width="900" height="330" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Cloud Shared Responsibility Model — Who Secures What?</text>
      <!-- Legend -->
      <rect x="570" y="25" width="16" height="16" rx="4" fill="#06b6d4"/>
      <text x="594" y="38" class="lbl-sm">Customer</text>
      <rect x="668" y="25" width="16" height="16" rx="4" fill="#8b5cf6"/>
      <text x="692" y="38" class="lbl-sm">Shared</text>
      <rect x="752" y="25" width="16" height="16" rx="4" fill="#475569"/>
      <text x="776" y="38" class="lbl-sm">Cloud Provider</text>

      <!-- Column headers -->
      <text x="315" y="76" text-anchor="middle" class="col">On-Premises</text>
      <text x="468" y="76" text-anchor="middle" class="col">IaaS (e.g. EC2)</text>
      <text x="621" y="76" text-anchor="middle" class="col">PaaS (e.g. App Svc)</text>
      <text x="774" y="76" text-anchor="middle" class="col">SaaS (e.g. M365)</text>

      <!-- Row 1: Data & Classification -->
      <text x="32" y="112" class="rowlbl">Data &amp; AI Training Inputs</text>
      <rect x="245" y="90" width="140" height="34" rx="6" fill="#06b6d4"/><text x="315" y="111" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="398" y="90" width="140" height="34" rx="6" fill="#06b6d4"/><text x="468" y="111" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="551" y="90" width="140" height="34" rx="6" fill="#06b6d4"/><text x="621" y="111" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="704" y="90" width="140" height="34" rx="6" fill="#06b6d4"/><text x="774" y="111" text-anchor="middle" class="cell-txt">Customer</text>

      <!-- Row 2: Identities & Access (IAM) -->
      <text x="32" y="152" class="rowlbl">Accounts, IAM &amp; Endpoints</text>
      <rect x="245" y="130" width="140" height="34" rx="6" fill="#06b6d4"/><text x="315" y="151" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="398" y="130" width="140" height="34" rx="6" fill="#06b6d4"/><text x="468" y="151" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="551" y="130" width="140" height="34" rx="6" fill="#8b5cf6"/><text x="621" y="151" text-anchor="middle" class="cell-txt">Shared</text>
      <rect x="704" y="130" width="140" height="34" rx="6" fill="#8b5cf6"/><text x="774" y="151" text-anchor="middle" class="cell-txt">Shared (Users=Cust.)</text>

      <!-- Row 3: Applications -->
      <text x="32" y="192" class="rowlbl">Application Code &amp; Config</text>
      <rect x="245" y="170" width="140" height="34" rx="6" fill="#06b6d4"/><text x="315" y="191" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="398" y="170" width="140" height="34" rx="6" fill="#06b6d4"/><text x="468" y="191" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="551" y="170" width="140" height="34" rx="6" fill="#06b6d4"/><text x="621" y="191" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="704" y="170" width="140" height="34" rx="6" fill="#475569"/><text x="774" y="191" text-anchor="middle" class="cell-txt">Provider</text>

      <!-- Row 4: Operating System & Runtime -->
      <text x="32" y="232" class="rowlbl">Guest OS, Patches &amp; Runtime</text>
      <rect x="245" y="210" width="140" height="34" rx="6" fill="#06b6d4"/><text x="315" y="231" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="398" y="210" width="140" height="34" rx="6" fill="#06b6d4"/><text x="468" y="231" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="551" y="210" width="140" height="34" rx="6" fill="#475569"/><text x="621" y="231" text-anchor="middle" class="cell-txt">Provider</text>
      <rect x="704" y="210" width="140" height="34" rx="6" fill="#475569"/><text x="774" y="231" text-anchor="middle" class="cell-txt">Provider</text>

      <!-- Row 5: Hypervisor & Physical -->
      <text x="32" y="272" class="rowlbl">Hypervisor, Servers &amp; Facility</text>
      <rect x="245" y="250" width="140" height="34" rx="6" fill="#06b6d4"/><text x="315" y="271" text-anchor="middle" class="cell-txt">Customer</text>
      <rect x="398" y="250" width="140" height="34" rx="6" fill="#475569"/><text x="468" y="271" text-anchor="middle" class="cell-txt">Provider</text>
      <rect x="551" y="250" width="140" height="34" rx="6" fill="#475569"/><text x="621" y="271" text-anchor="middle" class="cell-txt">Provider</text>
      <rect x="704" y="250" width="140" height="34" rx="6" fill="#475569"/><text x="774" y="271" text-anchor="middle" class="cell-txt">Provider</text>

      <!-- Callout -->
      <rect x="32" y="298" width="812" height="28" rx="6" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/>
      <text x="438" y="317" text-anchor="middle" class="lbl-sm">Exam Rule: NO MATTER the cloud model (IaaS / PaaS / SaaS), you NEVER outsource responsibility for your DATA &amp; USER ACCESS.</text>
    </svg>`
  },

  cryptoFlows: {
    title: 'Cryptography Comparison: Symmetric vs. Asymmetric vs. Hashing vs. Digital Signatures',
    svg: `<svg viewBox="0 0 920 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cryptography Mechanisms Comparison">
      <style>
        .card { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 13.5px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 11.5px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 10.5px; }
        .wht { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 10.5px; font-weight: 700; }
      </style>

      <!-- Panel 1: Symmetric -->
      <rect x="10" y="10" width="442" height="148" rx="12" class="card"/>
      <text x="28" y="34" class="hdr">1. Symmetric Encryption (e.g., AES-256)</text>
      <text x="28" y="51" class="lbl-sm">Goal: Confidentiality (FAST, bulk data) · Trap: Key sharing</text>
      <rect x="28" y="72" width="84" height="36" rx="8" fill="var(--bg-card)" stroke="#06b6d4"/>
      <text x="70" y="94" text-anchor="middle" class="lbl">Plaintext</text>
      <line x1="112" y1="90" x2="148" y2="90" stroke="#06b6d4" stroke-width="2"/>
      <rect x="150" y="70" width="134" height="40" rx="8" fill="#06b6d4"/>
      <text x="217" y="88" text-anchor="middle" class="wht">SAME Secret Key</text>
      <text x="217" y="102" text-anchor="middle" class="wht">Encrypt &amp; Decrypt</text>
      <line x1="284" y1="90" x2="320" y2="90" stroke="#06b6d4" stroke-width="2"/>
      <rect x="322" y="72" width="108" height="36" rx="8" fill="var(--bg-card)" stroke="#06b6d4"/>
      <text x="376" y="94" text-anchor="middle" class="lbl">Plaintext</text>
      <text x="226" y="138" text-anchor="middle" class="lbl-sm">Used for: Disk encryption, Wi-Fi (WPA3), VPN bulk traffic</text>

      <!-- Panel 2: Asymmetric -->
      <rect x="468" y="10" width="442" height="148" rx="12" class="card"/>
      <text x="486" y="34" class="hdr">2. Asymmetric Encryption (e.g., RSA, ECC)</text>
      <text x="486" y="51" class="lbl-sm">Goal: Confidentiality + Safe Key Exchange (SLOWER)</text>
      <rect x="486" y="72" width="106" height="36" rx="8" fill="var(--bg-card)" stroke="#8b5cf6"/>
      <text x="539" y="88" text-anchor="middle" class="lbl">Encrypt w/</text>
      <text x="539" y="102" text-anchor="middle" class="lbl-sm">Receiver PUBLIC</text>
      <line x1="592" y1="90" x2="634" y2="90" stroke="#8b5cf6" stroke-width="2"/>
      <rect x="636" y="72" width="90" height="36" rx="8" fill="#8b5cf6"/>
      <text x="681" y="94" text-anchor="middle" class="wht">Ciphertext</text>
      <line x1="726" y1="90" x2="768" y2="90" stroke="#8b5cf6" stroke-width="2"/>
      <rect x="770" y="72" width="118" height="36" rx="8" fill="var(--bg-card)" stroke="#8b5cf6"/>
      <text x="829" y="88" text-anchor="middle" class="lbl">Decrypt w/</text>
      <text x="829" y="102" text-anchor="middle" class="lbl-sm">Receiver PRIVATE</text>
      <text x="689" y="138" text-anchor="middle" class="lbl-sm">Used for: TLS/HTTPS handshake, exchanging symmetric keys</text>

      <!-- Panel 3: Hashing -->
      <rect x="10" y="172" width="442" height="148" rx="12" class="card"/>
      <text x="28" y="196" class="hdr">3. Cryptographic Hashing (e.g., SHA-256)</text>
      <text x="28" y="213" class="lbl-sm">Goal: Integrity ONLY · One-way (cannot be decrypted!)</text>
      <rect x="28" y="234" width="124" height="36" rx="8" fill="var(--bg-card)" stroke="#10b981"/>
      <text x="90" y="256" text-anchor="middle" class="lbl">Any Size File</text>
      <line x1="152" y1="252" x2="188" y2="252" stroke="#10b981" stroke-width="2"/>
      <rect x="190" y="232" width="96" height="40" rx="8" fill="#10b981"/>
      <text x="238" y="256" text-anchor="middle" class="wht">SHA-256()</text>
      <line x1="286" y1="252" x2="318" y2="252" stroke="#10b981" stroke-width="2"/>
      <rect x="320" y="234" width="110" height="36" rx="8" fill="var(--bg-card)" stroke="#10b981"/>
      <text x="375" y="250" text-anchor="middle" class="lbl">Fixed Digest</text>
      <text x="375" y="264" text-anchor="middle" class="lbl-sm">a7f3...9c2b</text>
      <text x="226" y="300" text-anchor="middle" class="lbl-sm">1-bit change = completely different hash (avalanche effect)</text>

      <!-- Panel 4: Digital Signature -->
      <rect x="468" y="172" width="442" height="148" rx="12" class="card"/>
      <text x="486" y="196" class="hdr">4. Digital Signature (Hash + Sender Private Key)</text>
      <text x="486" y="213" class="lbl-sm">Goal: Integrity + Authentication + Non-Repudiation</text>
      <rect x="486" y="234" width="108" height="36" rx="8" fill="var(--bg-card)" stroke="#f59e0b"/>
      <text x="540" y="250" text-anchor="middle" class="lbl">Sign Hash w/</text>
      <text x="540" y="264" text-anchor="middle" class="lbl-sm">Sender PRIVATE</text>
      <line x1="594" y1="252" x2="634" y2="252" stroke="#f59e0b" stroke-width="2"/>
      <rect x="636" y="234" width="90" height="36" rx="8" fill="#f59e0b"/>
      <text x="681" y="256" text-anchor="middle" class="wht">Signature</text>
      <line x1="726" y1="252" x2="768" y2="252" stroke="#f59e0b" stroke-width="2"/>
      <rect x="770" y="234" width="118" height="36" rx="8" fill="var(--bg-card)" stroke="#f59e0b"/>
      <text x="829" y="250" text-anchor="middle" class="lbl">Verify w/</text>
      <text x="829" y="264" text-anchor="middle" class="lbl-sm">Sender PUBLIC</text>
      <text x="689" y="300" text-anchor="middle" class="lbl-sm">Note: Digital signature alone does NOT provide Confidentiality!</text>
    </svg>`
  },

  irLifecycle: {
    title: '6-Phase Incident Response Lifecycle (Containment Comes Before Eradication!)',
    svg: `<svg viewBox="0 0 920 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Incident Response 6 Phase Lifecycle">
      <style>
        .bg-panel { fill: var(--svg-surface); stroke: var(--border); stroke-width: 1.5; }
        .hdr { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 700; }
        .lbl { fill: var(--text-primary); font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 700; }
        .lbl-sm { fill: var(--text-secondary); font-family: system-ui, -apple-system, sans-serif; font-size: 10.2px; }
        .num { fill: #ffffff; font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 800; }
      </style>
      <rect x="10" y="10" width="900" height="250" rx="14" class="bg-panel"/>
      <text x="32" y="42" class="hdr">Incident Response Lifecycle (NIST 6-Phase Standard)</text>
      <text x="32" y="60" class="lbl-sm">High-yield exam trap: ALWAYS Contain (isolate) BEFORE you Eradicate (wipe/reimage)</text>

      <!-- Phase 1 -->
      <rect x="28" y="88" width="128" height="106" rx="10" fill="var(--bg-card)" stroke="#8b5cf6" stroke-width="2"/>
      <circle cx="92" cy="88" r="14" fill="#8b5cf6"/><text x="92" y="92" text-anchor="middle" class="num">1</text>
      <text x="92" y="122" text-anchor="middle" class="lbl">Preparation</text>
      <text x="92" y="142" text-anchor="middle" class="lbl-sm">IR Plan &amp; team</text>
      <text x="92" y="157" text-anchor="middle" class="lbl-sm">Tabletop drills</text>
      <text x="92" y="172" text-anchor="middle" class="lbl-sm">SIEM &amp; backups</text>

      <line x1="158" y1="141" x2="173" y2="141" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="169,136 177,141 169,146" fill="var(--text-muted)"/>

      <!-- Phase 2 -->
      <rect x="176" y="88" width="128" height="106" rx="10" fill="var(--bg-card)" stroke="#06b6d4" stroke-width="2"/>
      <circle cx="240" cy="88" r="14" fill="#06b6d4"/><text x="240" y="92" text-anchor="middle" class="num">2</text>
      <text x="240" y="120" text-anchor="middle" class="lbl">Detection &amp;</text>
      <text x="240" y="135" text-anchor="middle" class="lbl">Analysis</text>
      <text x="240" y="154" text-anchor="middle" class="lbl-sm">Spot IOCs / logs</text>
      <text x="240" y="169" text-anchor="middle" class="lbl-sm">Confirm &amp; triage</text>

      <line x1="306" y1="141" x2="321" y2="141" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="317,136 325,141 317,146" fill="var(--text-muted)"/>

      <!-- Phase 3 -->
      <rect x="324" y="88" width="128" height="106" rx="10" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="388" cy="88" r="14" fill="#f59e0b"/><text x="388" y="92" text-anchor="middle" class="num">3</text>
      <text x="388" y="122" text-anchor="middle" class="lbl">Containment</text>
      <text x="388" y="142" text-anchor="middle" class="lbl-sm">Unplug / isolate</text>
      <text x="388" y="157" text-anchor="middle" class="lbl-sm">Stop spread</text>
      <text x="388" y="172" text-anchor="middle" class="lbl-sm">Save evidence</text>

      <line x1="454" y1="141" x2="469" y2="141" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="465,136 473,141 465,146" fill="var(--text-muted)"/>

      <!-- Phase 4 -->
      <rect x="472" y="88" width="128" height="106" rx="10" fill="var(--bg-card)" stroke="#f43f5e" stroke-width="2"/>
      <circle cx="536" cy="88" r="14" fill="#f43f5e"/><text x="536" y="92" text-anchor="middle" class="num">4</text>
      <text x="536" y="122" text-anchor="middle" class="lbl">Eradication</text>
      <text x="536" y="142" text-anchor="middle" class="lbl-sm">Delete malware</text>
      <text x="536" y="157" text-anchor="middle" class="lbl-sm">Wipe &amp; patch</text>
      <text x="536" y="172" text-anchor="middle" class="lbl-sm">Fix root cause</text>

      <line x1="602" y1="141" x2="617" y2="141" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="613,136 621,141 613,146" fill="var(--text-muted)"/>

      <!-- Phase 5 -->
      <rect x="620" y="88" width="128" height="106" rx="10" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <circle cx="684" cy="88" r="14" fill="#10b981"/><text x="684" y="92" text-anchor="middle" class="num">5</text>
      <text x="684" y="122" text-anchor="middle" class="lbl">Recovery</text>
      <text x="684" y="142" text-anchor="middle" class="lbl-sm">Restore backups</text>
      <text x="684" y="157" text-anchor="middle" class="lbl-sm">Validate &amp; test</text>
      <text x="684" y="172" text-anchor="middle" class="lbl-sm">Monitor closely</text>

      <line x1="750" y1="141" x2="765" y2="141" stroke="var(--text-muted)" stroke-width="2"/>
      <polygon points="761,136 769,141 761,146" fill="var(--text-muted)"/>

      <!-- Phase 6 -->
      <rect x="768" y="88" width="126" height="106" rx="10" fill="var(--bg-card)" stroke="#06b6d4" stroke-width="2"/>
      <circle cx="831" cy="88" r="14" fill="#06b6d4"/><text x="831" y="92" text-anchor="middle" class="num">6</text>
      <text x="831" y="120" text-anchor="middle" class="lbl">Lessons</text>
      <text x="831" y="135" text-anchor="middle" class="lbl">Learned</text>
      <text x="831" y="154" text-anchor="middle" class="lbl-sm">Blameless review</text>
      <text x="831" y="169" text-anchor="middle" class="lbl-sm">Update IR plan</text>

      <!-- Feedback loop arrow -->
      <path d="M 831 196 L 831 228 L 92 228 L 92 203" fill="none" stroke="#8b5cf6" stroke-width="2.2" stroke-dasharray="6,4"/>
      <polygon points="86,207 92,196 98,207" fill="#8b5cf6"/>
      <rect x="330" y="216" width="260" height="22" rx="11" fill="var(--bg-card)" stroke="#8b5cf6"/>
      <text x="460" y="231" text-anchor="middle" class="lbl-sm">Continuous Improvement → Strengthen Preparation</text>
    </svg>`
  }
};
