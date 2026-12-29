/* Domain 4: Networking & Cloud Security — 27 Unique Questions (21.6% weight)
   Difficulty: 1 (Foundational: 8) · 2 (Standard: 11) · 3 (Hard/Scenario: 8)
   Includes 2 Interactive SVG Hotspot Questions
*/
window.ISC2QuestionsD4 = [
  {
    id: 'd4-q1', domain: 'd4', difficulty: 1, type: 'multi',
    prompt: 'Which TWO protocols encrypt data in transit by default to protect confidentiality? (Choose TWO.)',
    options: [
      'Telnet (Port 23)',
      'SSH (Port 22)',
      'HTTP (Port 80)',
      'HTTPS (Port 443)',
      'FTP (Port 21)'
    ],
    answer: [1, 3],
    explanation: 'SSH (Port 22) and HTTPS (Port 443) encrypt network traffic by default. Telnet (23), HTTP (80), and plain FTP (21) transmit credentials and data in cleartext.'
  },
  {
    id: 'd4-q2', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'A network security engineer needs an inline perimeter appliance that can inspect incoming traffic and AUTOMATICALLY drop malicious packets in real time when an attack signature matches. Which solution should be deployed?',
    options: [
      'Network Intrusion Detection System (NIDS)',
      'Network Intrusion Prevention System (NIPS)',
      'Security Information and Event Management (SIEM)',
      'Network Time Protocol (NTP) server'
    ],
    answer: 1,
    explanation: 'A NIPS sits inline and actively blocks/drops malicious traffic in real time. A NIDS sits passively on a SPAN/TAP port and only generates alerts.'
  },
  {
    id: 'd4-q3', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'An organization hosts a public-facing e-commerce web server that queries an internal customer database. Where should the web server be placed to BEST protect the internal network?',
    options: [
      'Directly on the internal corporate LAN',
      'On the corporate guest Wi-Fi VLAN',
      'Inside a Demilitarized Zone (DMZ) / screened subnet isolated by firewalls',
      'On the same subnet as the Active Directory Domain Controller'
    ],
    answer: 2,
    explanation: 'Public-facing services belong in a DMZ (screened subnet) between external and internal firewalls so a web server breach does not expose the internal database or Domain Controller directly.'
  },
  {
    id: 'd4-q4', domain: 'd4', difficulty: 2, type: 'multi',
    prompt: 'A company migrates its corporate email to a SaaS provider. Under the Cloud Shared Responsibility Model, which TWO responsibilities STILL belong primarily to the customer? (Choose TWO.)',
    options: [
      'Physical security of the cloud provider\'s data centers',
      'Managing user accounts, MFA, and access permissions',
      'Patching the underlying virtualization hypervisor',
      'Classifying and protecting sensitive company data inside emails',
      'Maintaining backup generators and cooling units'
    ],
    answer: [1, 3],
    explanation: 'No matter the cloud model (IaaS, PaaS, or SaaS), the customer ALWAYS owns their data/classification and user identities/access permissions. The provider owns the physical facility, hardware, hypervisor, and (for SaaS) OS/app patching.'
  },
  {
    id: 'd4-q5', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'A startup wants to deploy its custom web application code in the cloud without managing underlying physical hardware, virtualization layers, or operating system patches. Which cloud service model BEST fits this requirement?',
    options: [
      'Infrastructure as a Service (IaaS)',
      'Platform as a Service (PaaS)',
      'Software as a Service (SaaS)',
      'On-premises Private Cloud'
    ],
    answer: 1,
    explanation: 'PaaS lets developers focus purely on deploying custom code and data while the cloud provider manages OS patches, runtime, hypervisor, and hardware. (In IaaS, the customer must patch the guest OS.)'
  },
  {
    id: 'd4-q6', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'Which statement BEST describes the core principle of a Zero Trust architecture?',
    options: [
      'Trust all traffic inside the corporate firewall, and authenticate only external connections',
      'Never trust, always verify—every user, device, and request must be authenticated and authorized regardless of network location',
      'Eliminate all remote access and require all work to be performed on-site',
      'Encrypt internet-facing traffic while leaving internal traffic unencrypted for speed'
    ],
    answer: 1,
    explanation: 'Zero Trust eliminates implicit trust based on network location (inside vs. outside). Every user, device, and request must be continuously verified and authorized with least privilege.'
  },
  {
    id: 'd4-q7', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'While a remote employee uses unencrypted public café Wi-Fi, an attacker sets up a rogue access point with the same network name and silently intercepts and relays traffic between the employee and their bank. What attack is this, and what is the BEST defense?',
    options: [
      'DDoS attack; defend with a UPS',
      'On-Path / Man-in-the-Middle (MitM) attack; defend with a VPN',
      'SQL Injection; defend with a mantrap',
      'Password spraying; defend with CCTV'
    ],
    answer: 1,
    explanation: 'Intercepting/relaying traffic via a rogue "Evil Twin" AP is an On-Path / Man-in-the-Middle (MitM) attack. A VPN encrypts all traffic in a tunnel so the rogue AP cannot read or alter it.'
  },
  {
    id: 'd4-q8', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'At which layer of the OSI model do IP addresses and routers primarily operate?',
    options: [
      'Layer 1 — Physical',
      'Layer 2 — Data Link',
      'Layer 3 — Network',
      'Layer 4 — Transport'
    ],
    answer: 2,
    explanation: 'Layer 3 (Network) handles logical IP addressing (IPv4/IPv6), packets, and routing. Switches and MAC addresses operate at Layer 2 (Data Link); TCP/UDP and ports operate at Layer 4 (Transport).'
  },
  {
    id: 'd4-q9', domain: 'd4', difficulty: 2, type: 'hotspot',
    prompt: 'HOTSPOT — Click the BEST network zone on the diagram below where a new public-facing e-commerce web server should be deployed to protect the internal customer database.',
    answer: 'zone-dmz',
    zones: [
      { id: 'zone-internet', label: 'A. Untrusted Internet' },
      { id: 'zone-dmz', label: 'B. DMZ / Screened Subnet' },
      { id: 'zone-lan', label: 'C. Internal Trusted LAN' },
      { id: 'zone-ad', label: 'D. Active Directory / DB Subnet' }
    ],
    svg: `<svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Network Zone Hotspot Diagram">
      <rect x="6" y="6" width="808" height="208" rx="12" fill="var(--svg-surface)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="24" y="30" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">Click the target zone to place the public-facing e-commerce web server:</text>
      <line x1="150" y1="118" x2="670" y2="118" stroke="var(--text-muted)" stroke-width="3"/>
      <g class="hs-zone" data-hotspot-id="zone-internet" tabindex="0">
        <rect x="26" y="68" width="136" height="100" rx="12" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="2"/>
        <text x="94" y="108" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">A. Internet</text>
        <text x="94" y="128" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-family="system-ui">(Untrusted)</text>
      </g>
      <rect x="182" y="88" width="44" height="60" rx="6" fill="#475569"/>
      <text x="204" y="122" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui">FW1</text>
      <g class="hs-zone" data-hotspot-id="zone-dmz" tabindex="0">
        <rect x="246" y="62" width="176" height="112" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,3"/>
        <text x="334" y="104" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">B. DMZ</text>
        <text x="334" y="123" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-family="system-ui">Screened Subnet</text>
        <text x="334" y="142" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="system-ui">(Between FW1 &amp; FW2)</text>
      </g>
      <rect x="442" y="88" width="44" height="60" rx="6" fill="#475569"/>
      <text x="464" y="122" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="system-ui">FW2</text>
      <g class="hs-zone" data-hotspot-id="zone-lan" tabindex="0">
        <rect x="506" y="68" width="136" height="100" rx="12" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
        <text x="574" y="108" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">C. Staff LAN</text>
        <text x="574" y="128" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-family="system-ui">Internal Users</text>
      </g>
      <g class="hs-zone" data-hotspot-id="zone-ad" tabindex="0">
        <rect x="658" y="68" width="136" height="100" rx="12" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" stroke-width="2"/>
        <text x="726" y="104" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">D. Core DB</text>
        <text x="726" y="124" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-family="system-ui">&amp; Active Dir.</text>
        <text x="726" y="140" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="system-ui">(Restricted)</text>
      </g>
      <text x="410" y="198" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="system-ui">Click directly on Zone A, B, C, or D (or use the accessible buttons below)</text>
    </svg>`,
    explanation: 'Zone B (DMZ / Screened Subnet) sits between the external and internal firewalls. Placing public-facing web servers there limits exposure if compromised, protecting the Staff LAN and Core Database / Active Directory.'
  },
  {
    id: 'd4-q10', domain: 'd4', difficulty: 3, type: 'hotspot',
    prompt: 'HOTSPOT — Click the exact location on the network diagram where an inline Network Intrusion Prevention System (NIPS) MUST be placed to actively block malicious internet packets BEFORE they reach the DMZ web server.',
    answer: 'pos-inline',
    zones: [
      { id: 'pos-inline', label: 'A. Inline between External Firewall & DMZ' },
      { id: 'pos-tap', label: 'B. Passive SPAN/TAP Port (Off-Path)' },
      { id: 'pos-guest', label: 'C. Guest Wi-Fi VLAN' },
      { id: 'pos-backup', label: 'D. Offline Cold Backup Vault' }
    ],
    svg: `<svg viewBox="0 0 820 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NIPS Placement Hotspot Diagram">
      <rect x="6" y="6" width="808" height="233" rx="12" fill="var(--svg-surface)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="24" y="30" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">Where must the NIPS sit to actively DROP attack traffic before reaching DMZ?</text>
      <!-- Path -->
      <line x1="120" y1="100" x2="700" y2="100" stroke="var(--text-muted)" stroke-width="3"/>
      <rect x="24" y="72" width="110" height="56" rx="10" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="2"/>
      <text x="79" y="104" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">Internet</text>
      <rect x="164" y="72" width="90" height="56" rx="8" fill="#475569"/>
      <text x="209" y="104" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui">Ext. FW</text>
      <!-- A: Inline -->
      <g class="hs-zone" data-hotspot-id="pos-inline" tabindex="0">
        <rect x="284" y="66" width="150" height="68" rx="10" fill="rgba(6,182,212,0.16)" stroke="#06b6d4" stroke-width="2.5" stroke-dasharray="6,3"/>
        <text x="359" y="96" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">A. Inline Path</text>
        <text x="359" y="114" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-family="system-ui">(Traffic flows through)</text>
      </g>
      <rect x="466" y="72" width="130" height="56" rx="10" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="2"/>
      <text x="531" y="104" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">DMZ Web Srv</text>
      <rect x="630" y="72" width="160" height="56" rx="10" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
      <text x="710" y="104" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">Internal LAN</text>
      <!-- B: Passive tap -->
      <line x1="612" y1="100" x2="612" y2="154" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="4,3"/>
      <g class="hs-zone" data-hotspot-id="pos-tap" tabindex="0">
        <rect x="498" y="156" width="218" height="58" rx="10" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="2"/>
        <text x="607" y="182" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">B. Passive SPAN / TAP</text>
        <text x="607" y="199" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-family="system-ui">(Copy of traffic only)</text>
      </g>
      <!-- C: Guest Wi-Fi -->
      <g class="hs-zone" data-hotspot-id="pos-guest" tabindex="0">
        <rect x="260" y="156" width="210" height="58" rx="10" fill="rgba(100,116,139,0.16)" stroke="var(--border-strong)" stroke-width="2"/>
        <text x="365" y="182" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">C. Guest Wi-Fi VLAN</text>
        <text x="365" y="199" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-family="system-ui">(Visitor laptops)</text>
      </g>
      <!-- D: Cold Vault -->
      <g class="hs-zone" data-hotspot-id="pos-backup" tabindex="0">
        <rect x="24" y="156" width="210" height="58" rx="10" fill="rgba(100,116,139,0.16)" stroke="var(--border-strong)" stroke-width="2"/>
        <text x="129" y="182" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700" font-family="system-ui">D. Cold Backup Vault</text>
        <text x="129" y="199" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-family="system-ui">(Air-gapped tapes)</text>
      </g>
    </svg>`,
    explanation: 'A NIPS MUST be placed INLINE (Position A) so all packets pass directly through it and malicious traffic can be dropped before reaching the DMZ web server. Position B (passive SPAN/TAP) only receives a copy of traffic—suitable for a NIDS, NOT an IPS.'
  },
  {
    id: 'd4-q11', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'A small hospital keeps sensitive patient databases on-premises to meet strict local regulations while using a public cloud platform to host its public appointment-booking web app. Which cloud deployment model is this?',
    options: ['Public cloud', 'Private cloud', 'Hybrid cloud', 'Community cloud'],
    answer: 2,
    explanation: 'Combining on-premises/private infrastructure with public cloud resources into an integrated architecture is a Hybrid cloud deployment.'
  },
  {
    id: 'd4-q12', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'Which wireless security protocol is the CURRENT recommended best practice for encrypting corporate and home Wi-Fi networks?',
    options: ['WEP', 'WPA (TKIP)', 'WPA3 (SAE)', 'Open (unencrypted)'],
    answer: 2,
    explanation: 'WPA3 uses Simultaneous Authentication of Equals (SAE) for stronger handshake security and resists offline dictionary attacks. WEP is completely broken and should never be used.'
  },
  {
    id: 'd4-q13', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'Which network device operates primarily at Layer 2 (Data Link) of the OSI model and forwards frames based on MAC addresses?',
    options: ['Switch', 'Router', 'Application Proxy', 'DNS Resolver'],
    answer: 0,
    explanation: 'Switches operate at Layer 2 using MAC addresses and frames. Routers operate at Layer 3 using IP addresses and packets.'
  },
  {
    id: 'd4-q14', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'What is the primary security benefit of deploying a **stateful** firewall instead of a basic **stateless** packet-filtering firewall?',
    options: [
      'It tracks active connection states (e.g., TCP handshakes) rather than inspecting packets blindly in isolation',
      'It physically prevents tailgating into server rooms',
      'It replaces the need for all endpoint antivirus',
      'It only works on IPv6 networks'
    ],
    answer: 0,
    explanation: 'Stateful firewalls maintain a state table tracking active connections and only permit inbound replies belonging to established valid sessions—far stronger than stateless packet-by-packet ACLs.'
  },
  {
    id: 'd4-q15', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'A company uses a cloud service (IaaS) to host Linux virtual machines. Under the Shared Responsibility Model, who is responsible for applying security patches to the Linux guest operating system inside those VMs?',
    options: [
      'The Cloud Service Provider (CSP)',
      'The Customer',
      'The internet service provider (ISP)',
      'Nobody; cloud VMs cannot be patched'
    ],
    answer: 1,
    explanation: 'In IaaS, the CSP secures the physical data center, hardware, network fabric, and hypervisor. The customer is responsible for patching the guest OS, apps, firewall rules, IAM, and data.'
  },
  {
    id: 'd4-q16', domain: 'd4', difficulty: 2, type: 'match',
    prompt: 'Match each network protocol to its default TCP/UDP port number.',
    choices: ['22', '23', '53', '443', '3389'],
    pairs: [
      { item: 'SSH (Encrypted remote CLI)', answer: '22' },
      { item: 'Telnet (Insecure cleartext CLI)', answer: '23' },
      { item: 'DNS (Domain name lookup)', answer: '53' },
      { item: 'HTTPS (Encrypted web traffic)', answer: '443' },
      { item: 'RDP (Windows Remote Desktop)', answer: '3389' }
    ],
    explanation: 'High-yield port list: SSH = 22, Telnet = 23, DNS = 53, HTTP = 80, HTTPS = 443, RDP = 3389, FTP = 21.'
  },
  {
    id: 'd4-q17', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'Which concept separates corporate laptops, visitor guest Wi-Fi, and smart security cameras (IoT) onto isolated virtual networks so a hacked camera cannot reach payroll servers?',
    options: ['Network segmentation / VLANs', 'Flat network design', 'Data degaussing', 'Password rotation'],
    answer: 0,
    explanation: 'Network segmentation (using VLANs, subnets, and firewall ACLs) isolates risky or IoT/guest devices and prevents lateral movement during a breach.'
  },
  {
    id: 'd4-q18', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'Why was IPv6 created with 128-bit addresses to replace the 32-bit IPv4 addressing scheme?',
    options: [
      'IPv4 ran out of sufficient unique public addresses to handle global internet growth',
      'IPv4 cannot transmit encrypted HTTPS packets',
      'IPv6 eliminates the need for firewalls completely',
      'IPv6 only works inside private LANs'
    ],
    answer: 0,
    explanation: 'IPv4 provides ~4.3 billion addresses (32-bit). IPv6 expands to 128 bits (3.4 × 10³⁸ addresses) to eliminate address exhaustion and support modern IoT/cloud scale.'
  },
  {
    id: 'd4-q19', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'An organization wants to protect a public REST API and e-commerce login page specifically against SQL injection, cross-site scripting (XSS), and malicious HTTP bots. Which specialized security device is MOST effective?',
    options: [
      'Web Application Firewall (WAF)',
      'Network Time Protocol (NTP) server',
      'Layer 2 unmanaged hub',
      'Tape backup drive'
    ],
    answer: 0,
    explanation: 'A WAF inspects Layer 7 (HTTP/HTTPS) payloads specifically to block web application attacks like SQLi, XSS, and credential-stuffing bots.'
  },
  {
    id: 'd4-q20', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'What is the PRIMARY risk of deploying older Internet of Things (IoT) / Operational Technology (OT) devices—such as factory sensors or smart HVAC units—directly onto the main office LAN?',
    options: [
      'They frequently ship with default passwords, weak encryption, and limited patching, offering attackers an easy pivot point',
      'They automatically replace Active Directory domain controllers',
      'They disable TLS 1.3 across all office laptops',
      'They prevent printers from connecting'
    ],
    answer: 0,
    explanation: 'IoT/OT devices often lack regular firmware updates and use weak defaults. Change defaults immediately and isolate them on a dedicated VLAN with strict egress filtering.'
  },
  {
    id: 'd4-q21', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'An attacker poisons a company\'s DNS cache so that employees typing "intranet.company.com" are silently redirected to a fake look-alike IP address that steals passwords. Which CIA pillar is MOST directly attacked by DNS poisoning?',
    options: ['Integrity', 'Availability only', 'Physical safety', 'Elasticity'],
    answer: 0,
    explanation: 'DNS poisoning corrupts domain-to-IP resolution records (Integrity). Defend with DNSSEC, strict recursive server hardening, and HTTPS certificate verification.'
  },
  {
    id: 'd4-q22', domain: 'd4', difficulty: 1, type: 'single',
    prompt: 'Which TCP/IP transport protocol provides **reliable, ordered delivery** using a three-way handshake (SYN, SYN-ACK, ACK)?',
    options: ['TCP', 'UDP', 'ICMP', 'ARP'],
    answer: 0,
    explanation: 'TCP is connection-oriented and guarantees reliable, ordered delivery via a 3-way handshake. UDP is connectionless and faster (used for DNS queries, VoIP, video streaming).'
  },
  {
    id: 'd4-q23', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'Several regional government agencies with identical regulatory requirements share a dedicated cloud infrastructure operated exclusively for those agencies. Which cloud deployment model is this?',
    options: ['Public cloud', 'Private cloud', 'Hybrid cloud', 'Community cloud'],
    answer: 3,
    explanation: 'A Community cloud is shared by multiple organizations with common missions, compliance mandates, or security concerns (e.g., healthcare consortia or government agencies).'
  },
  {
    id: 'd4-q24', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'An enterprise integrates an external cloud-hosted Large Language Model (LLM) API into its internal customer-service portal. Which network security control combination BEST protects sensitive customer data flowing to that external AI service?',
    options: [
      'Unencrypted HTTP over port 80 with shared permanent API keys',
      'TLS-encrypted HTTPS traffic, outbound DLP inspection/redaction, and short-lived least-privilege API credentials',
      'Opening port 23 (Telnet) directly to the public internet',
      'Exposing the internal SQL database directly to the LLM provider'
    ],
    answer: 1,
    explanation: 'Securing external AI/LLM connections requires encrypting data in transit (TLS/HTTPS), scanning/redacting PII/IP via Data Loss Prevention (DLP), and authenticating with scoped, rotated API keys.'
  },
  {
    id: 'd4-q25', domain: 'd4', difficulty: 2, type: 'single',
    prompt: 'Which cloud computing characteristic allows an online retailer to automatically spin up extra web servers during a holiday traffic spike and shut them down afterward to control cost?',
    options: ['Rapid elasticity', 'Non-repudiation', 'Degaussing', 'Defense-in-Depth'],
    answer: 0,
    explanation: 'Rapid elasticity (auto-scaling) expands and contracts compute resources dynamically based on demand, paired with measured service (pay-as-you-go).'
  },
  {
    id: 'd4-q26', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'A network administrator wants to verify that corporate laptops are fully patched and compliant with endpoint security policies BEFORE granting them access to the office Ethernet/Wi-Fi network. Which technology enforces this?',
    options: [
      'Network Access Control (NAC)',
      'Unencrypted FTP',
      'Round-robin DNS',
      'Symmetric disk encryption'
    ],
    answer: 0,
    explanation: 'NAC checks device identity and health posture (OS patch level, EDR active) before admitting the endpoint to the production VLAN—quarantining non-compliant devices automatically.'
  },
  {
    id: 'd4-q27', domain: 'd4', difficulty: 3, type: 'single',
    prompt: 'Why is layering firewalls, VLAN segmentation, EDR, MFA, and data encryption together called **Defense-in-Depth**?',
    options: [
      'If an attacker bypasses one security layer, subsequent independent layers still detect or stop the attack',
      'It replaces all administrative policies with hardware',
      'It guarantees 100% immunity from all zero-day attacks',
      'It requires only a single perimeter router'
    ],
    answer: 0,
    explanation: 'Defense-in-Depth avoids single points of failure by stacking diverse preventive, detective, and corrective controls across administrative, physical, network, host, app, and data layers.'
  }
];
