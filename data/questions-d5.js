/* Domain 5: Security Operations & Incident Response — 21 Unique Questions (16.8% weight)
   Difficulty: 1 (Foundational: 6) · 2 (Standard: 9) · 3 (Hard/Scenario: 6)
   Includes 1 Interactive SVG Hotspot Question (SIEM Log Analysis)
*/
window.ISC2QuestionsD5 = [
  {
    id: 'd5-q1', domain: 'd5', difficulty: 2, type: 'order',
    prompt: 'Place the six phases of the Incident Response lifecycle in the CORRECT chronological order (1 through 6).',
    items: [
      'Containment',
      'Recovery',
      'Preparation',
      'Lessons Learned (Post-Incident Activity)',
      'Detection and Analysis (Identification)',
      'Eradication'
    ],
    answer: [2, 4, 0, 5, 1, 3],
    explanation: 'Correct NIST order: (1) Preparation → (2) Detection & Analysis → (3) Containment → (4) Eradication → (5) Recovery → (6) Lessons Learned. Remember: always Contain BEFORE you Eradicate!'
  },
  {
    id: 'd5-q2', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'A SOC analyst confirms that a workstation on the finance network is actively running ransomware and encrypting files on a shared drive. What should the analyst do FIRST?',
    options: [
      'Immediately wipe and reimage the infected workstation',
      'Isolate the infected workstation from the network to contain the spread',
      'Hold a lessons-learned review with executive leadership',
      'Pay the ransom immediately to restore encrypted files'
    ],
    answer: 1,
    explanation: 'Containment (isolating the host from the network) always comes before Eradication (wiping/reimaging) so the ransomware stops spreading to other systems and valuable evidence is preserved.'
  },
  {
    id: 'd5-q3', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'A security administrator wants to verify that a downloaded software patch has not been altered or corrupted since the vendor published it. Which cryptographic technique is BEST suited for this purpose?',
    options: [
      'Symmetric encryption (e.g., AES-256)',
      'Cryptographic hashing (e.g., SHA-256)',
      'Base64 encoding',
      'Steganography'
    ],
    answer: 1,
    explanation: 'Cryptographic hashing (SHA-256) creates a unique fixed-length digest to verify Integrity. AES encrypts for Confidentiality; Base64 is just encoding (zero security).'
  },
  {
    id: 'd5-q4', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'A database administrator notices slow query performance on a production server and immediately installs an unapproved patch during peak business hours, causing a 2-hour outage. Which security operations process was bypassed?',
    options: [
      'Vulnerability scanning',
      'Change management',
      'Data classification',
      'Penetration testing'
    ],
    answer: 1,
    explanation: 'Applying an unapproved, untested change directly to production bypasses Change Management (which requires an RFC, impact assessment, approval, staging tests, maintenance window, and rollback plan).'
  },
  {
    id: 'd5-q5', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'A company\'s CFO receives a phone call that sounds identical to the CEO\'s voice urgently ordering an immediate wire transfer for a "confidential acquisition" and warning the CFO not to tell anyone. What is this attack called?',
    options: [
      'A watering hole attack',
      'AI-enhanced vishing (voice phishing / deepfake social engineering)',
      'Tailgating',
      'A replay attack'
    ],
    answer: 1,
    explanation: 'Voice-based phishing is vishing. Combining AI voice cloning with urgency, authority, and secrecy is AI-enhanced vishing / deepfake social engineering. Always verify out-of-band on a known phone number!'
  },
  {
    id: 'd5-q6', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'An organization is retiring solid-state drives (SSDs) that previously stored regulated, highly confidential customer records. Which sanitization method will NOT reliably erase data on SSDs?',
    options: [
      'Physical shredding / pulverizing (Destroy)',
      'Degaussing (strong magnetic field)',
      'Cryptographic erase of self-encrypting SSD keys',
      'Incineration at a certified destruction facility'
    ],
    answer: 1,
    explanation: 'Degaussing uses a strong magnetic field, which only works on magnetic storage (HDDs and tapes). SSDs store data in flash memory cells, so degaussing does NOT erase them!'
  },
  {
    id: 'd5-q7', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'Before hiring an external security firm to perform a penetration test against a company\'s live web application, what MUST the organization ensure is in place FIRST?',
    options: [
      'Shut down all firewalls and IDS sensors so the testers finish faster',
      'Obtain explicit written authorization and signed Rules of Engagement defining scope',
      'Notify the general public via press release before testing begins',
      'Grant the external testers permanent domain administrator credentials'
    ],
    answer: 1,
    explanation: 'A penetration test simulates real exploitation and is illegal/unethical without explicit written authorization and clearly scoped Rules of Engagement (dates, targets, allowed techniques, emergency contacts).'
  },
  {
    id: 'd5-q8', domain: 'd5', difficulty: 2, type: 'hotspot',
    prompt: 'HOTSPOT — Inspect the SIEM authentication log snippet below. Click the log entry that shows the clearest indicator of a suspicious **impossible-travel account compromise**.',
    answer: 'log-3',
    zones: [
      { id: 'log-1', label: 'Line 1: 09:02:11 · alice · New York, US · MFA OK' },
      { id: 'log-2', label: 'Line 2: 09:05:44 · bob · London, UK · SSO OK' },
      { id: 'log-3', label: 'Line 3: 09:11:03 · alice · Eastern Europe (TOR) · Admin Export' },
      { id: 'log-4', label: 'Line 4: 09:14:22 · svc_backup · Internal DC · Scheduled OK' }
    ],
    svg: `<svg viewBox="0 0 820 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SIEM Log Analysis Hotspot">
      <rect x="6" y="6" width="808" height="226" rx="12" fill="var(--svg-surface)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="24" y="30" fill="var(--text-primary)" font-size="13" font-weight="700" font-family="system-ui">SIEM Unified Auth Log (UTC) — Click the compromised / suspicious event:</text>
      <text x="34" y="54" fill="var(--text-muted)" font-size="11" font-family="ui-monospace, Consolas, monospace">TIMESTAMP   USER         SOURCE                  ACTION / STATUS</text>

      <g class="hs-zone" data-hotspot-id="log-1" tabindex="0">
        <rect x="22" y="62" width="776" height="34" rx="6" fill="var(--bg-card-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="34" y="83" fill="var(--text-primary)" font-size="12" font-family="ui-monospace, Consolas, monospace">09:02:11    alice        198.51.100.14 (US-NY)   LOGIN_SUCCESS · MFA=PASS</text>
      </g>
      <g class="hs-zone" data-hotspot-id="log-2" tabindex="0">
        <rect x="22" y="102" width="776" height="34" rx="6" fill="var(--bg-card-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="34" y="123" fill="var(--text-primary)" font-size="12" font-family="ui-monospace, Consolas, monospace">09:05:44    bob          203.0.113.8  (UK-LON)   SSO_LOGIN · ManagedLaptop</text>
      </g>
      <g class="hs-zone" data-hotspot-id="log-3" tabindex="0">
        <rect x="22" y="142" width="776" height="34" rx="6" fill="var(--bg-card-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="34" y="163" fill="var(--text-primary)" font-size="12" font-family="ui-monospace, Consolas, monospace">09:11:03    alice        185.220.101.4 (TOR-EU)  BULK_EXPORT_PAYROLL · 4.2GB</text>
      </g>
      <g class="hs-zone" data-hotspot-id="log-4" tabindex="0">
        <rect x="22" y="182" width="776" height="34" rx="6" fill="var(--bg-card-elev)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="34" y="203" fill="var(--text-primary)" font-size="12" font-family="ui-monospace, Consolas, monospace">09:14:22    svc_backup   10.20.1.5    (DC-INT)   NIGHTLY_SNAPSHOT_VERIFY OK</text>
      </g>
    </svg>`,
    explanation: 'Line 3 shows user "alice" performing a 4.2 GB payroll export from a TOR exit node in Europe just 9 minutes after authenticating normally in New York, US—a classic impossible-travel / session hijacking Indicator of Compromise (IOC)!'
  },
  {
    id: 'd5-q9', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'Why is synchronizing system clocks across firewalls, domain controllers, and endpoints using NTP (Network Time Protocol) critical for Security Operations?',
    options: [
      'It ensures SIEM log timestamps align accurately so analysts can reconstruct true attack timelines',
      'It encrypts database backups automatically',
      'It prevents phishing emails from reaching user inboxes',
      'It replaces multi-factor authentication'
    ],
    answer: 0,
    explanation: 'If system clocks drift, logs from different servers cannot be reliably correlated in a SIEM or presented accurately during forensic investigations and legal proceedings.'
  },
  {
    id: 'd5-q10', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'Which encryption type uses ONE shared secret key to both encrypt and decrypt data, making it fast and ideal for full-disk encryption and VPN bulk traffic?',
    options: ['Symmetric encryption (e.g., AES)', 'Asymmetric encryption (e.g., RSA)', 'Hashing (e.g., SHA-256)', 'Base64 encoding'],
    answer: 0,
    explanation: 'Symmetric encryption (AES-256, ChaCha20) uses one shared key and is very fast for large volumes of data. Asymmetric uses a public/private key pair (slower, good for key exchange/TLS handshake).'
  },
  {
    id: 'd5-q11', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'During an HTTPS (TLS) connection, how do asymmetric and symmetric encryption typically work TOGETHER?',
    options: [
      'Asymmetric encryption securely exchanges a temporary symmetric session key; symmetric encryption then encrypts the bulk web traffic rapidly',
      'Symmetric encryption signs the certificate; hashing sends the web page',
      'Only Base64 encoding is used over HTTPS',
      'Asymmetric encryption encrypts every image file directly for maximum speed'
    ],
    answer: 0,
    explanation: 'Hybrid cryptography combines the best of both worlds: Asymmetric (RSA/ECC) handles safe key exchange during the handshake, and Symmetric (AES) encrypts the bulk traffic quickly.'
  },
  {
    id: 'd5-q12', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'Which security testing activity uses an **automated** scanner to identify known missing patches and misconfigurations WITHOUT exploiting the flaws?',
    options: ['Vulnerability scanning', 'Penetration testing', 'Red team adversary emulation', 'Physical tailgating'],
    answer: 0,
    explanation: 'Vulnerability scanning is automated and non-intrusive—detecting known CVEs/misconfigs. Penetration testing actively exploits flaws (with written permission) to prove real-world impact.'
  },
  {
    id: 'd5-q13', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'An attacker registers a malicious SMS text message pretending to be a parcel courier asking employees to click a link and enter their corporate login. What type of attack is this?',
    options: ['Smishing', 'Vishing', 'Whaling', 'Watering hole'],
    answer: 0,
    explanation: 'Smishing = SMS/text message phishing. Vishing = voice/phone phishing. Whaling = phishing targeting senior executives (CEO/CFO).'
  },
  {
    id: 'd5-q14', domain: 'd5', difficulty: 1, type: 'single',
    prompt: 'Maintaining an up-to-date inventory of all hardware, software, cloud resources, and AI models in an organization is the foundation of which SecOps capability?',
    options: ['Asset management', 'Physical deterrence', 'Degaussing', 'Risk transference'],
    answer: 0,
    explanation: '"You cannot protect what you don\'t know you have." Accurate asset management enables patching, vulnerability scanning, licensing, and incident scoping.'
  },
  {
    id: 'd5-q15', domain: 'd5', difficulty: 3, type: 'single',
    prompt: 'During digital forensics evidence collection, which principle ensures that investigators preserve documentation showing EVERY person who handled, transferred, or analyzed a seized hard drive?',
    options: ['Chain of custody', 'Risk acceptance', 'Rapid elasticity', 'Separation of environments'],
    answer: 0,
    explanation: 'Chain of custody records who collected, possessed, transferred, and examined evidence—with timestamps and hashes—so evidence remains trustworthy and admissible in court.'
  },
  {
    id: 'd5-q16', domain: 'd5', difficulty: 3, type: 'single',
    prompt: 'When an organization finishes recovering from a major ransomware incident, leadership holds a blameless meeting asking "What worked, what slowed us down, and how do we update our IR plan?" Which phase is this?',
    options: ['Lessons Learned (Post-Incident Activity)', 'Preparation', 'Containment', 'Eradication'],
    answer: 0,
    explanation: 'Lessons Learned closes the IR loop—documenting root cause, timeline, and control gaps so findings feed back into strengthening Preparation.'
  },
  {
    id: 'd5-q17', domain: 'd5', difficulty: 2, type: 'single',
    prompt: 'In an enterprise SOC, which team combines the attacking perspective (Red Team) and defending perspective (Blue Team) collaboratively to rapidly improve detection rules and response speed?',
    options: ['Purple Team', 'Black Hat Team', 'Change Advisory Board', 'Disaster Recovery Hot Site'],
    answer: 0,
    explanation: 'Purple Teaming fosters open collaboration between offensive testers (Red) and defenders (Blue) to tune alerts, close gaps, and validate SOC readiness.'
  },
  {
    id: 'd5-q18', domain: 'd5', difficulty: 3, type: 'single',
    prompt: 'A software developer creates a secure configuration template that disables unused ports, removes default accounts, and enables host firewalls on every new Windows server before deployment. What is this security practice called?',
    options: ['System hardening using secure baselines', 'Data poisoning', 'Social engineering', 'Cryptographic hashing'],
    answer: 0,
    explanation: 'Hardening reduces the attack surface by applying standardized secure configuration baselines (e.g., CIS Benchmarks) before systems go into production.'
  },
  {
    id: 'd5-q19', domain: 'd5', difficulty: 3, type: 'single',
    prompt: 'A forensic responder arrives at a compromised laptop that is STILL powered on. According to the **Order of Volatility**, which type of evidence should be captured FIRST before powering off or unplugging power?',
    options: [
      'RAM / active memory contents, CPU registers, and running network connections',
      'Archived paper printouts in the filing cabinet',
      'Off-site quarterly backup tapes',
      'Serial number sticker on the bottom of the laptop'
    ],
    answer: 0,
    explanation: 'Volatility moves from most fleeting to most persistent: CPU/RAM/active connections vanish immediately if powered off, so capture volatile memory FIRST before imaging disks or checking backups.'
  },
  {
    id: 'd5-q20', domain: 'd5', difficulty: 3, type: 'multi',
    prompt: 'Which TWO controls are MOST effective at reducing the impact of **ransomware** across enterprise workstations and servers? (Choose TWO.)',
    options: [
      'Maintaining tested, offline/immutable backups isolated from the corporate network',
      'Paying every ransom demand immediately without investigation',
      'Enforcing least privilege, timely patching, and EDR to limit execution and spread',
      'Granting all staff local administrator permissions for convenience',
      'Disabling network segmentation so backups stay mounted everywhere'
    ],
    answer: [0, 2],
    explanation: 'Offline/immutable backups guarantee recovery without paying attackers, while least privilege, patching, and EDR reduce the chance ransomware can execute or spread.'
  },
  {
    id: 'd5-q21', domain: 'd5', difficulty: 3, type: 'single',
    prompt: 'An attacker compromises a niche online engineering forum visited exclusively by defense-contractor engineers and plants drive-by malware to infect visitors. What type of attack is this?',
    options: ['Watering hole attack', 'Smishing', 'Brute-force attack', 'Credential stuffing'],
    answer: 0,
    explanation: 'A watering hole attack infects a legitimate website frequented by a targeted group of victims rather than attacking the victims directly.'
  }
];
