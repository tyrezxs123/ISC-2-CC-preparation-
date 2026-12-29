/* Complete ISC2 CC Study Notes, Comparison Tables & Flashcards (Sept 1, 2026 Blueprint) */
window.ISC2Data = {
  overview: {
    subtitle: 'Updated September 1, 2026 Exam Outline · Offline Interactive Study Hub',
    specs: [
      { label: 'Testing Format', value: 'CAT (Adaptive)', note: 'Difficulty adapts to each answer' },
      { label: 'Questions', value: '100 – 125 Items', note: 'Includes scored + pretest items' },
      { label: 'Time Limit', value: '2 Hours (120 min)', note: '~1 minute per question' },
      { label: 'Passing Score', value: '700 / 1,000', note: 'Scaled score (not raw 70%)' },
      { label: 'Go Back / Review?', value: 'NO', note: 'Clicking Next locks your answer' },
      { label: 'Item Types', value: 'MCQ + Advanced', note: 'Matching, ordering, multi-select' }
    ],
    mindset: [
      {
        title: 'Human Safety ALWAYS Comes First',
        body: 'In any fire, medical emergency, or safety-critical system flaw, protecting human life overrides servers, revenue, deadlines, and employer orders.'
      },
      {
        title: 'Spot Capitalized Keywords',
        body: 'Read carefully for BEST, MOST, FIRST, PRIMARY, LEAST, NOT, and EXCEPT. Multiple choices may be technically true—pick the one that fits the exact stage or goal.'
      },
      {
        title: 'Think Policy & Process Before Reacting',
        body: 'Don\'t jump straight to wiping servers, blocking everyone, or firing staff. Assess risk, follow policy, contain safely, and use change management.'
      },
      {
        title: 'Trust the CAT Algorithm',
        body: 'If questions feel harder, that is a GOOD sign—you are being pushed above passing. If the test continues past Q100, stay calm and keep pacing (~1 min/Q).'
      }
    ],
    legacyComparison: {
      headers: ['Domain #', 'Current Blueprint (Sept 1, 2026+)', 'Current Weight', 'Legacy Pre-Sept 2026 Name & Weight'],
      rows: [
        ['1', 'Security Principles (+ AI basics)', '24.0%', 'Security Principles (26%)'],
        ['2', 'Security Governance (+ BC/DR)', '17.3%', 'BC, DR & Incident Response (10%)'],
        ['3', 'Identity & Access Management (IAM)', '20.0%', 'Access Controls Concepts (22%)'],
        ['4', 'Networking & Cloud Security Concepts', '21.3%', 'Network Security (24%)'],
        ['5', 'Security Operations & Incident Response', '17.3%', 'Security Operations (18%)']
      ],
      note: 'Legacy weights sum to 100%. Current official weights round to 99.9%. Notice how Incident Response moved to Domain 5, BC/DR moved under Domain 2 (Governance), Cloud expanded in Domain 4, and foundational AI security is woven across all 5 domains.'
    },
    examDayChecklist: [
      'Bring TWO valid forms of ID (at least one government-issued photo ID with signature). Name must match registration EXACTLY.',
      'Arrive at the Pearson VUE test center 30 minutes early for check-in, palm vein scan, and photo.',
      'Empty pockets completely and place phone, watch, keys, and water in the provided locker.',
      'Use your whiteboard / erasable pad to jot down quick memory anchors right after starting (e.g., CIA, RTO vs. RPO, IR 6 phases, Code of Ethics order).',
      'Pace checkpoints: ~30 min = Q30, ~60 min = Q60, ~90 min = Q90, ~120 min = Q125 max.',
      'Never leave a question blank—since you cannot go back, eliminate 2 wrong answers and commit to the best remaining choice.'
    ]
  },

  domains: [
    {
      id: 'd1',
      number: 1,
      title: 'Security Principles',
      shortTitle: 'Security Principles',
      weight: '24.0%',
      color: '#06b6d4',
      summary: 'Foundational security concepts, CIA triad, AAA, non-repudiation, privacy, risk management lifecycle, security control types & functions, ISC2 Code of Ethics, and AI security foundations.',
      diagramId: 'ciaDefense',
      diagramCaption: 'CIA Triad protected by AAA/Non-Repudiation alongside Defense-in-Depth concentric security layers.',
      topics: [
        {
          id: 'd1-t1',
          title: 'CIA Triad, AAA & Non-Repudiation',
          keyPoints: [
            'Confidentiality keeps data secret from unauthorized viewing (encryption, access controls, MFA, need-to-know).',
            'Integrity ensures data is accurate and unaltered in transit or at rest (hashing, digital signatures, checksums, input validation).',
            'Availability ensures authorized users have reliable access when needed (backups, RAID, clustering, UPS, DDoS protection).',
            'AAA = Authentication (who are you?), Authorization (what can you do?), Accounting/Auditing (what did you do? logs).',
            'Non-repudiation prevents someone from denying they performed an action (achieved via digital signatures + audit logs).'
          ],
          example: 'A finance officer digitally signs a $50,000 wire transfer using their private key. This proves the amount wasn\'t altered (Integrity) and the officer can\'t claim "I never sent that" (Non-repudiation).',
          examTrap: 'Digital signatures do NOT encrypt the message content, so they do NOT provide Confidentiality on their own!'
        },
        {
          id: 'd1-t2',
          title: 'Risk Management & Treatment Strategies',
          keyPoints: [
            'Risk = Likelihood × Impact of a Threat exploiting a Vulnerability against an Asset.',
            'Qualitative risk uses descriptive labels (High/Medium/Low); Quantitative uses numbers (SLE = AV × EF; ALE = SLE × ARO).',
            'Four Risk Treatments: Avoid (stop the risky activity), Mitigate/Reduce (add controls), Transfer/Share (buy insurance or outsource liability), Accept (knowingly absorb residual risk).',
            'Residual Risk is the risk that remains AFTER controls are applied. Controls should never cost more than the asset they protect.'
          ],
          example: 'An organization stops storing customer credit card numbers on its servers and uses a PCI-compliant payment processor instead—reducing/avoiding direct card-storage risk and transferring processing burden.',
          examTrap: 'Buying cyber insurance transfers FINANCIAL impact, not regulatory accountability or reputational damage.'
        },
        {
          id: 'd1-t3',
          title: 'Security Control Categories & Functions',
          keyPoints: [
            'Three Categories (HOW implemented): Administrative/Managerial (policies, training, audits), Technical/Logical (firewalls, encryption, EDR, ACLs), Physical (locks, guards, fences, mantraps).',
            'Key Functions (WHEN/WHY they act): Preventive (stops incident before it happens), Detective (identifies/alerts during or after), Corrective (fixes/restores after), Deterrent (discourages attackers), Compensating (alternative control when primary isn\'t feasible).'
          ],
          example: 'A SIEM alert that emails the SOC after 5 failed logins is Technical + Detective. Automatically locking the account is Technical + Preventive. Restoring from backup is Corrective.',
          examTrap: 'CCTV cameras are Detective (they record/alert), NOT Preventive. "Authorized Personnel Only" signs and bright lights are Deterrent.'
        },
        {
          id: 'd1-t4',
          title: 'ISC2 Code of Ethics (Strict Priority Order)',
          keyPoints: [
            '1st: Protect society, the common good, necessary public trust and confidence, and the infrastructure.',
            '2nd: Act honorably, honestly, justly, responsibly, and legally.',
            '3rd: Provide diligent and competent service to principals (your employer/clients).',
            '4th: Advance and protect the profession.'
          ],
          example: 'If your CEO orders you to hide a flaw in a pacemaker or power-grid controller until next quarter, Canon 1 (Protect society) overrides Canon 3 (Serve your employer).',
          examTrap: 'Memorize the EXACT order: Society → Honorable/Legal → Employer → Profession. This is a classic ordering or scenario question!'
        },
        {
          id: 'd1-t5',
          title: 'Privacy & Foundational AI Security Principles',
          keyPoints: [
            'Privacy focuses on protecting Personally Identifiable Information (PII)—name, SSN, medical data, biometrics—and collecting only what is needed (data minimization).',
            'AI Data Poisoning attacks tamper with training data to bias or break model decisions → threatens Integrity.',
            'Prompt Injection / Sensitive Data Leakage happens when confidential inputs or PII are exposed by an LLM → threatens Confidentiality & Privacy.',
            'AI Model/API Downtime or Denial-of-Wallet threatens Availability.'
          ],
          example: 'An attacker slips mislabeled invoices into a bank\'s fraud-detection AI training set so fraudulent transfers get approved. That directly compromises Integrity.',
          examTrap: 'Autonomous AI agents accessing enterprise APIs must follow the same AAA and Least Privilege principles as human accounts.'
        }
      ],
      comparisons: [
        {
          id: 'd1-c1',
          title: 'CIA Triad: Confidentiality vs. Integrity vs. Availability',
          headers: ['Concept', 'Core Question', 'Primary Controls', 'Classic Threat / Attack', 'Example'],
          rows: [
            ['Confidentiality', 'Is it kept secret?', 'Encryption (AES/TLS), ACLs, MFA, Masking', 'Eavesdropping, data breach, AI prompt leak', 'Encrypting customer payroll files with AES-256'],
            ['Integrity', 'Is it accurate & unaltered?', 'Hashing (SHA-256), digital signatures, CRC', 'Tampering, MITM editing, AI data poisoning', 'Verifying a downloaded patch matches vendor SHA-256'],
            ['Availability', 'Is it usable when needed?', 'Backups, RAID, clustering, UPS, load balancers', 'DDoS, ransomware outage, power failure', 'Dual ISPs keeping an e-commerce store online 99.99%']
          ],
          takeaway: 'Memory hook: C = Secret, I = Untampered, A = Up & Running.'
        },
        {
          id: 'd1-c2',
          title: 'AAA & Non-Repudiation Breakdown',
          headers: ['Term', 'Meaning', 'Real-World Example'],
          rows: [
            ['Authentication', 'Proving you are who you claim to be', 'Entering password + authenticator app OTP'],
            ['Authorization', 'Determining what you are allowed to access', 'Allowing HR role to view payroll, blocking interns'],
            ['Accounting (Auditing)', 'Tracking and logging actions performed', 'SIEM recording who downloaded CustomerList.csv at 2:14 PM'],
            ['Non-Repudiation', 'Undeniable proof of origin / action', 'Sender signs contract PDF with private cryptographic key']
          ],
          takeaway: 'Authentication happens BEFORE Authorization. Accounting records everything for accountability.'
        },
        {
          id: 'd1-c3',
          title: 'Threat vs. Vulnerability vs. Risk vs. Impact',
          headers: ['Term', 'Definition', 'Example (Home Analogy)', 'Example (Cyber)'],
          rows: [
            ['Asset', 'Something valuable to protect', 'Your house and jewelry', 'Customer database server'],
            ['Vulnerability', 'A weakness or flaw', 'An unlocked front window', 'Unpatched Apache web server flaw'],
            ['Threat', 'Potential source of harm / actor', 'A burglar walking down the street', 'Ransomware gang scanning port 443'],
            ['Risk', 'Likelihood × Impact of exploitation', 'Chance the burglar enters & steals items', 'Probability × cost of database breach'],
            ['Exposure / Impact', 'Damage caused if threat succeeds', 'Loss of jewelry + repair costs', '$2M fine, downtime, lost trust']
          ],
          takeaway: 'Patching removes the Vulnerability; firewalls reduce Threat exposure; Risk is the combination of likelihood and impact.'
        },
        {
          id: 'd1-c4',
          title: 'Four Risk Treatment Strategies',
          headers: ['Strategy', 'Action Taken', 'When Used', 'Concrete Example'],
          rows: [
            ['Avoid (Terminate)', 'Stop the activity causing the risk', 'Risk is too high with no viable control', 'Shutting down an insecure legacy portal entirely'],
            ['Mitigate (Reduce)', 'Deploy controls to lower likelihood/impact', 'Most common everyday treatment', 'Applying patches, MFA, encryption, and EDR'],
            ['Transfer (Share)', 'Shift financial burden to a third party', 'Low-likelihood, catastrophic loss', 'Buying cyber liability insurance policy'],
            ['Accept (Retain)', 'Acknowledge and take no extra action', 'Control cost exceeds asset value', 'Accepting minor risk on a non-critical test blog']
          ],
          takeaway: 'Only executive/business risk owners—not junior admins—can formally accept risk!'
        },
        {
          id: 'd1-c5',
          title: 'Security Control Categories vs. Functions',
          headers: ['Type', 'Category (How?)', 'Preventive', 'Detective', 'Corrective / Deterrent'],
          rows: [
            ['Administrative', 'Policies, training, governance', 'Background checks, SoD policy', 'Quarterly access audit', 'Termination / disciplinary policy'],
            ['Technical (Logical)', 'Software, hardware, crypto', 'Firewall ACL, MFA, IPS, AES', 'IDS, SIEM alerts, log review', 'Auto-quarantine, backup restore'],
            ['Physical', 'Tangible real-world barriers', 'Mantrap, badge lock, fence', 'CCTV, motion sensor, door alarm', 'Warning sign (Deterrent), guard response']
          ],
          takeaway: 'One control has BOTH a Category AND a Function (e.g., Security Guard = Physical + Deterrent/Preventive/Detective).'
        },
        {
          id: 'd1-c6',
          title: 'ISC2 Code of Ethics (Strict Priority Order)',
          headers: ['Priority', 'Canon', 'Core Meaning', 'Conflict Winner'],
          rows: [
            ['#1 (Highest)', 'Protect society, common good, public trust & infrastructure', 'Human safety and public interest', 'Beats ALL other canons'],
            ['#2', 'Act honorably, honestly, justly, responsibly & legally', 'Obey law, tell the truth, stay objective', 'Beats employer wishes & career'],
            ['#3', 'Provide diligent & competent service to principals', 'Do your job well for employer/clients', 'Beats advancing the profession'],
            ['#4', 'Advance and protect the profession', 'Mentor, educate, uphold reputation', 'Never override #1–#3']
          ],
          takeaway: 'S-H-E-P mnemonic: Society → Honorable → Employer → Profession.'
        }
      ]
    },

    {
      id: 'd2',
      number: 2,
      title: 'Security Governance',
      shortTitle: 'Governance & BC/DR',
      weight: '17.3%',
      color: '#8b5cf6',
      summary: 'Laws, regulations, compliance frameworks, document hierarchy (policies/standards/procedures/guidelines), risk metrics/KRIs, Business Continuity & Disaster Recovery (BC/DR), recovery sites, security awareness, and AI governance.',
      diagramId: 'governanceRtoRpo',
      diagramCaption: 'Governance document pyramid (top-down authority) and BC/DR timeline clearly separating RPO (past data loss) vs. RTO (future downtime).',
      topics: [
        {
          id: 'd2-t1',
          title: 'Governance Document Hierarchy',
          keyPoints: [
            'Policies: High-level, management-approved mandatory statements of intent ("what" and "why", technology-neutral).',
            'Standards: Mandatory specific baselines, benchmarks, or requirements ("use AES-256" or "minimum 14-char passwords").',
            'Procedures: Mandatory, detailed step-by-step instructions ("how to configure the firewall").',
            'Guidelines: Optional / recommended best practices offering flexibility when no strict standard applies.'
          ],
          example: 'Policy: "All company data must be protected in transit." Standard: "Use TLS 1.3 minimum." Procedure: "Step 1: Open nginx.conf, Step 2: Set ssl_protocols TLSv1.3." Guideline: "Review certificates 30 days before expiry."',
          examTrap: 'Guidelines are the ONLY non-mandatory document in the hierarchy! Policies, Standards, and Procedures are all mandatory.'
        },
        {
          id: 'd2-t2',
          title: 'Laws, Regulations, Compliance & Metrics',
          keyPoints: [
            'Compliance is meeting legal, regulatory, or contractual requirements (GDPR for EU privacy, HIPAA for US healthcare, PCI-DSS for payment cards).',
            'Due Diligence = actively researching, understanding, and planning security (knowing what you should do).',
            'Due Care = actually implementing and maintaining reasonable safeguards (doing what you should do).',
            'Continuous monitoring uses KPIs (Key Performance Indicators — how well controls run) and KRIs (Key Risk Indicators — early warning signals of rising risk) on dashboards.'
          ],
          example: 'Running a risk assessment to discover unencrypted laptops is Due Diligence; actually deploying BitLocker encryption across all laptops is Due Care.',
          examTrap: 'A rising count of unpatched critical CVEs or phishing click rates is a KRI (signals growing risk exposure).'
        },
        {
          id: 'd2-t3',
          title: 'Business Continuity (BC) & Disaster Recovery (DR)',
          keyPoints: [
            'Business Continuity (BC) keeps critical business FUNCTIONS operating during a disruption (people, alternate workflows, manual workarounds).',
            'Disaster Recovery (DR) focuses on restoring IT SYSTEMS, networks, and data after a disaster.',
            'Business Impact Analysis (BIA) identifies mission-critical processes, Maximum Tolerable Downtime (MTD), RTO, and RPO.',
            'RPO = max tolerable DATA loss (how far back to last backup). RTO = max tolerable DOWNTIME (how fast IT must be back online).'
          ],
          example: 'If an e-commerce site takes backups every 15 minutes and must be restored in 4 hours after a crash: RPO = 15 min, RTO = 4 hours.',
          examTrap: 'If a scenario mentions a fire, earthquake, or flood, ALWAYS evacuate and protect human life FIRST before initiating DR failover!'
        },
        {
          id: 'd2-t4',
          title: 'Security Awareness, Culture & AI Governance',
          keyPoints: [
            'Employees are often called the "human firewall"—training transforms awareness into daily habits (reporting phishing, locking screens, verifying callers).',
            'AI Governance establishes Acceptable Use Policies (AUP), data-classification rules before pasting into public LLMs, human-in-the-loop reviews, and compliance tracking for automated decisions.',
            'Tailor training to audiences: general staff (phishing/passwords), developers (secure coding/API keys), executives (whaling/deepfakes/risk).'
          ],
          example: 'When staff start pasting client spreadsheets into a free AI chatbot, the BEST first administrative control is an AI Acceptable Use Policy paired with training—not firing staff or unplugging the internet.',
          examTrap: 'Policies have zero value unless communicated, acknowledged, enforced, and reviewed regularly.'
        }
      ],
      comparisons: [
        {
          id: 'd2-c1',
          title: 'Policy vs. Standard vs. Procedure vs. Guideline',
          headers: ['Document', 'Mandatory?', 'Scope / Level', 'Example'],
          rows: [
            ['Policy', 'Yes (Mandatory)', 'High-level intent ("What / Why")', '"All sensitive data must be encrypted"'],
            ['Standard', 'Yes (Mandatory)', 'Specific uniform requirement / baseline', '"AES-256 for storage; TLS 1.3 in transit"'],
            ['Procedure', 'Yes (Mandatory)', 'Exact step-by-step instructions ("How")', '"Click Settings → Security → Enable BitLocker"'],
            ['Guideline', 'No (Optional)', 'Recommended best practice / advice', '"Use a password manager to generate passphrases"']
          ],
          takeaway: 'Remember: Only Guidelines are optional. Procedures are always step-by-step.'
        },
        {
          id: 'd2-c2',
          title: 'BC vs. DR & Key Resilience Metrics',
          headers: ['Term', 'Full Name', 'What It Measures / Focus', 'Example'],
          rows: [
            ['BC', 'Business Continuity', 'Keeping business operations running', 'Manual call-center intake during ERP outage'],
            ['DR', 'Disaster Recovery', 'Restoring IT systems & data after outage', 'Failing over databases to secondary region'],
            ['RPO', 'Recovery Point Objective', 'Max tolerable DATA LOSS (time back)', '15 min (backup every 15 min)'],
            ['RTO', 'Recovery Time Objective', 'Max tolerable DOWNTIME to restore', '4 hours (must be online within 4 hrs)'],
            ['MTTR', 'Mean Time To Repair', 'Average actual time to fix a failed asset', 'Avg 45 min to replace a failed switch'],
            ['MTBF', 'Mean Time Between Failures', 'Expected time between hardware failures', 'Hard drive rated for 50,000 hrs']
          ],
          takeaway: 'RPO = Point of backup (past data). RTO = Time to recover (future outage). MTD must always be ≥ RTO.'
        },
        {
          id: 'd2-c3',
          title: 'Disaster Recovery Sites: Cold vs. Warm vs. Hot',
          headers: ['Site Type', 'Equipment & Power', 'Data Status', 'Ready In', 'Cost'],
          rows: [
            ['Cold Site', 'Empty shell + power/HVAC/network drops only', 'None (bring servers + tapes)', 'Weeks to months', '$ (Cheapest)'],
            ['Warm Site', 'Servers, racks & partial hardware ready', 'Outdated backups must be loaded', 'Hours to days', '$$ (Balanced)'],
            ['Hot Site', 'Identical full hardware & apps running', 'Real-time / near-real-time sync', 'Minutes (near-instant)', '$$$ (Most expensive)']
          ],
          takeaway: 'Strict 5-minute RTO? You need a Hot Site. Non-urgent org saving budget? Cold or Warm Site.'
        },
        {
          id: 'd2-c4',
          title: 'BC/DR Plan Testing Types (Least → Most Disruptive)',
          headers: ['Test Type', 'How It Works', 'Production Impact', 'Best For'],
          rows: [
            ['Checklist Review', 'Individuals read plan & verify contacts/steps', 'None', 'Quick accuracy check'],
            ['Tabletop Exercise', 'Team walks through a scenario verbally in a room', 'None', 'Finding role gaps & decision bottlenecks'],
            ['Simulation / Walk-through', 'Practicing response actions without shutting systems', 'Minimal / None', 'Validating communication & escalation'],
            ['Parallel Test', 'Turn on DR site while primary stays live', 'Low', 'Verifying backups/DR without risking prod'],
            ['Full Interruption', 'Shut down primary site & cut over completely', 'HIGH (real outage risk)', 'Ultimate proof—only after earlier tests pass']
          ],
          takeaway: 'Always start with low-disruption tests (Tabletop) before ever running a Full Interruption test!'
        },
        {
          id: 'd2-c5',
          title: 'Major Privacy & Security Frameworks / Regulations',
          headers: ['Name', 'Type', 'Scope / Protects', 'Key Exam Association'],
          rows: [
            ['GDPR', 'Law (EU)', 'Personal data of EU residents', 'Strict consent, 72-hr breach notice, hefty fines'],
            ['HIPAA', 'Law (US)', 'Protected Health Information (PHI)', 'Hospitals, insurers, medical records'],
            ['PCI-DSS', 'Industry Standard', 'Credit / debit cardholder data', 'Merchants, banks, payment processors'],
            ['NIST CSF', 'Voluntary Framework', 'Risk-based cybersecurity program', 'Govern, Identify, Protect, Detect, Respond, Recover'],
            ['ISO/IEC 27001', 'International Standard', 'ISMS certification & governance', 'Auditable security management system']
          ],
          takeaway: 'Notice GDPR & HIPAA are laws; PCI-DSS is an industry standard mandated by card brands; NIST CSF & ISO 27001 are frameworks.'
        }
      ]
    },

    {
      id: 'd3',
      number: 3,
      title: 'Identity & Access Management (IAM)',
      shortTitle: 'IAM & Access Control',
      weight: '20.0%',
      color: '#10b981',
      summary: 'Controlling WHO can access systems, data, AI repositories, and physical buildings—covering the identity lifecycle, MFA factors, Least Privilege, Separation of Duties, access control models (DAC/MAC/RBAC/ABAC), and physical access controls.',
      diagramId: 'iamLifecycleMantrap',
      diagramCaption: 'Identity Lifecycle loop (preventing orphaned accounts) and Physical Access Control Vestibule (Mantrap) to stop tailgating.',
      topics: [
        {
          id: 'd3-t1',
          title: 'Identity Lifecycle (Provisioning → Review → Deprovisioning)',
          keyPoints: [
            'Provisioning: Creating accounts, assigning least-privilege access based on job role during onboarding.',
            'Review / Maintenance: Periodic access audits and adjusting permissions when employees transfer roles (stops privilege creep).',
            'Deprovisioning: Promptly revoking accounts, VPN tokens, cloud API keys, and physical badges when staff leave or are terminated (prevents orphaned accounts).',
            'Single Sign-On (SSO) & Federation (SAML/OIDC) let users authenticate once across trusted apps—convenient, but requires strong MFA because one compromised password exposes multiple apps.'
          ],
          example: 'A quarterly audit finds 4 former employees who resigned 5 months ago still have active VPN accounts. That is a failure in Deprovisioning.',
          examTrap: 'Terminated employees pose insider risk—immediately disable accounts upon involuntary termination, coordinated with HR.'
        },
        {
          id: 'd3-t2',
          title: 'Multi-Factor Authentication (MFA)',
          keyPoints: [
            'True MFA requires at least TWO DIFFERENT factor categories:',
            '• Something You Know (Knowledge): Password, PIN, passphrase, secret security question.',
            '• Something You Have (Possession): Smart card, hardware token (YubiKey), phone OTP app, badge.',
            '• Something You Are (Inherence): Fingerprint, iris scan, facial recognition, voiceprint.',
            'Bonus factors sometimes mentioned: Somewhere You Are (Location/GPS) and Something You Do (Behavior/typing cadence).'
          ],
          example: 'Password + hardware security key = 2 factors (Know + Have) = TRUE MFA. Password + PIN + secret question = 1 factor (all Know) = NOT MFA!',
          examTrap: 'Two passwords or password + security question is STILL single-factor authentication. Classic ISC2 exam trap!'
        },
        {
          id: 'd3-t3',
          title: 'Logical Access Control Principles & AI Agents',
          keyPoints: [
            'Principle of Least Privilege: Grant only the minimum permissions necessary to perform a job—and nothing more.',
            'Need-to-Know: Even with high clearance, you only view specific data required for your current task.',
            'Separation of Duties (SoD): Split critical tasks across 2+ people so no single person can commit fraud or make an unchecked error.',
            'Apply Least Privilege strictly to API keys, service accounts, ML model repositories, and autonomous AI agents—never give a read-only agent root/admin rights!'
          ],
          example: 'A clerk creates a wire transfer, and a manager approves/releases it → Separation of Duties. Giving a ticket-summarizing AI agent read-only access to tickets (not full DB admin) → Least Privilege.',
          examTrap: 'SoD prevents fraud/collusion (2 people split 1 workflow). Least Privilege limits blast radius (1 user gets minimal rights).'
        },
        {
          id: 'd3-t4',
          title: 'Physical Access Controls & Tailgating Defense',
          keyPoints: [
            'Perimeter & Entry: Fences, bollards, turnstiles, badge readers, biometric locks, access control vestibules (mantraps).',
            'Tailgating: Unauthorized person sneaks closely behind an authorized employee WITHOUT their knowledge.',
            'Piggybacking: Authorized employee KNOWINGLY holds the door open for someone else (e.g., "I forgot my badge!").',
            'Best preventive physical control against tailgating = Access Control Vestibule (Mantrap) with interlocked doors and weight/optical sensors.'
          ],
          example: 'A delivery worker slips through a server room door before it clicks shut behind an engineer (tailgating). Signs warn (Deterrent), CCTV records (Detective), Mantrap stops it (Preventive).',
          examTrap: 'Security awareness training helps stop piggybacking (holding the door politely), while mantraps physically enforce 1-person entry.'
        }
      ],
      comparisons: [
        {
          id: 'd3-c1',
          title: 'Authentication Factors (True MFA vs. Fake MFA Trap)',
          headers: ['Factor Category', 'Also Known As', 'Examples', 'If Paired With Password'],
          rows: [
            ['Something You Know', 'Knowledge (Type 1)', 'Password, PIN, passphrase, security question', 'NOT MFA (same category!)'],
            ['Something You Have', 'Possession (Type 2)', 'Hardware token, smart card, badge, TOTP app', 'YES — True 2FA/MFA'],
            ['Something You Are', 'Inherence (Type 3)', 'Fingerprint, iris, face scan, retina', 'YES — True 2FA/MFA'],
            ['Somewhere You Are', 'Location', 'GPS coordinates, corporate IP geofence', 'Contextual / risk signal'],
            ['Something You Do', 'Behavioral', 'Keystroke dynamics, signature motion, gait', 'Behavioral biometric']
          ],
          takeaway: 'Classic exam question: "Password + 4-digit PIN + mother\'s maiden name = how many factors?" Answer: ONE!'
        },
        {
          id: 'd3-c2',
          title: 'Access Control Models: DAC vs. MAC vs. RBAC vs. ABAC',
          headers: ['Model', 'Who Decides Access?', 'Best Environment', 'Key Clue / Example'],
          rows: [
            ['DAC (Discretionary)', 'Data / Resource OWNER', 'Small offices, Google Drive / SharePoint', 'Folder owner shares doc with two teammates'],
            ['MAC (Mandatory)', 'Central authority + Labels', 'Military, government, classified systems', 'User with "Secret" clearance blocked from "Top Secret"'],
            ['RBAC (Role-Based)', 'Job Role / Group Title', 'Medium & large enterprises', 'New hire in "Payroll" group auto-gets payroll rights'],
            ['ABAC (Attribute-Based)', 'Dynamic Policy Rules / Context', 'Cloud, Zero Trust, modern IAM', 'Allow ONLY if Finance + Managed Laptop + 08:00–18:00']
          ],
          takeaway: 'DAC = Owner decides | MAC = Strict clearance labels | RBAC = Job role | ABAC = Dynamic attributes (time, location, device).'
        },
        {
          id: 'd3-c3',
          title: 'Least Privilege vs. Need-to-Know vs. Separation of Duties',
          headers: ['Principle', 'Core Idea', 'Prevents', 'Real-World Example'],
          rows: [
            ['Least Privilege', 'Minimum permissions needed for job', 'Blast radius of compromised account / AI agent', 'Support bot gets read-only API, not DB admin'],
            ['Need-to-Know', 'Granular access only to specific data required', 'Insider snooping / oversharing', 'Doctor can only open records of THEIR patients'],
            ['Separation of Duties', 'Split sensitive workflow across 2+ people', 'Fraud, theft, single-person error', 'One staff enters check; another signs/releases it'],
            ['Job Rotation', 'Periodically rotate staff across duties', 'Long-term hidden fraud / single point of failure', 'Auditors swap assigned accounts yearly']
          ],
          takeaway: 'All four work together! Notice Least Privilege shrinks one user\'s access; SoD divides one task between multiple users.'
        },
        {
          id: 'd3-c4',
          title: 'Physical Security Controls Comparison',
          headers: ['Control', 'Category & Function', 'Stops / Detects What?', 'Notes'],
          rows: [
            ['Access Control Vestibule (Mantrap)', 'Physical + Preventive', 'Tailgating / piggybacking', 'Only one interlocked door opens at a time'],
            ['Turnstile', 'Physical + Preventive', 'Crowd rushing / tailgating', 'Common in corporate lobby entrances'],
            ['Security Guard', 'Physical + Prev/Det/Deter', 'Unauthorized entry & theft', 'Can adapt to unexpected situations'],
            ['CCTV Camera', 'Physical + Detective', 'Records entry/incidents', 'Does NOT physically stop an intruder'],
            ['Fence / Bollards', 'Physical + Deterrent/Prev', 'Trespassers / vehicle ramming', 'Bollards stop cars hitting building lobby'],
            ['Lighting / Warning Signs', 'Physical + Deterrent', 'Discourages casual attackers', 'Cheapest psychological barrier']
          ],
          takeaway: 'Tailgating = sneaking behind without consent; Piggybacking = authorized person lets them in.'
        }
      ]
    },

    {
      id: 'd4',
      number: 4,
      title: 'Networking & Cloud Security Concepts',
      shortTitle: 'Networking & Cloud',
      weight: '21.3%',
      color: '#f59e0b',
      summary: 'OSI & TCP/IP models, IPv4/IPv6, common ports, firewalls, IDS/IPS, VPNs, DMZ & segmentation, wireless security, Defense-in-Depth, Zero Trust, Cloud service & deployment models, Shared Responsibility, IoT/OT, and securing cloud AI/LLM connections.',
      diagramId: 'networkDmz',
      diagramCaption: 'Enterprise DMZ (Screened Subnet) architecture contrasting inline blocking NIPS with passive alert-only NIDS + SIEM.',
      topics: [
        {
          id: 'd4-t1',
          title: 'OSI & TCP/IP Models + IP Addressing Basics',
          keyPoints: [
            'OSI 7 Layers (top to bottom): Application (7), Presentation (6), Session (5), Transport (4), Network (3), Data Link (2), Physical (1).',
            'TCP/IP 4 Layers: Application (combines OSI 5–7), Transport (4), Internet (3), Network Access / Link (1–2).',
            'IPv4 uses 32-bit addresses (e.g., 192.168.1.10); IPv6 uses 128-bit hexadecimal addresses (e.g., 2001:db8::1) to solve address exhaustion.',
            'Switches operate at Layer 2 (MAC addresses); Routers operate at Layer 3 (IP addresses); TCP = reliable (3-way handshake), UDP = fast/connectionless (DNS, streaming).'
          ],
          example: 'Remember OSI top-down: "All People Seem To Need Data Processing" (Application → Physical) or bottom-up: "Please Do Not Throw Sausage Pizza Away".',
          examTrap: 'Layer 2 = MAC/Frames/Switch. Layer 3 = IP/Packets/Router. Layer 4 = TCP & UDP/Segments/Ports.'
        },
        {
          id: 'd4-t2',
          title: 'Core Network Defenses: Firewalls, IDS/IPS, VPN & DMZ',
          keyPoints: [
            'Firewalls filter traffic by rules (IP, port, protocol, or app state). Stateless checks packets individually; Stateful tracks active connections.',
            'IDS (Intrusion Detection System) sits PASSIVELY on a SPAN/TAP port and ONLY alerts. IPS (Intrusion Prevention System) sits INLINE and actively DROPS/BLOCKS malicious traffic.',
            'VPN (Virtual Private Network) creates an encrypted tunnel over untrusted networks (like café Wi-Fi) to protect Confidentiality & Integrity.',
            'DMZ (Screened Subnet) isolates public-facing servers (web, email relay) between external and internal firewalls so breaches don\'t hit the internal LAN or AD.'
          ],
          example: 'A remote worker at an airport café connects to the corporate VPN so an attacker running a rogue Wi-Fi hotspot ("Evil Twin") cannot read or modify bank/company traffic.',
          examTrap: 'Inline + actively blocks = IPS. Passive + alerts only = IDS. Centralized log correlation across devices = SIEM.'
        },
        {
          id: 'd4-t3',
          title: 'Defense-in-Depth, Segmentation & Zero Trust',
          keyPoints: [
            'Defense-in-Depth layers multiple independent controls (admin → physical → perimeter → network → host → app → data) so no single failure exposes assets.',
            'Network Segmentation / VLANs divide a flat network into smaller zones (Staff, Guest Wi-Fi, IoT/OT, Finance) to stop attackers from moving laterally.',
            'Zero Trust replaces "castle-and-moat" trust with "Never Trust, Always Verify"—authenticate and authorize EVERY user, device, and request continuously, regardless of location.'
          ],
          example: 'Even if an employee plugs directly into an office wall jack inside the building, Zero Trust still requires device health verification + MFA + least-privilege authorization before touching the database.',
          examTrap: 'Trusting all internal LAN traffic and only authenticating external VPN users is the OPPOSITE of Zero Trust!'
        },
        {
          id: 'd4-t4',
          title: 'Cloud Security, Shared Responsibility & AI/IoT Connections',
          keyPoints: [
            'Cloud Service Models: IaaS (rent virtual machines/storage; customer patches OS), PaaS (deploy code; provider patches OS), SaaS (use ready software like M365/Gmail).',
            'Cloud Deployment Models: Public (shared infra, AWS/Azure/GCP), Private (dedicated to one org), Hybrid (mix of on-prem + cloud), Community (shared by orgs with common needs, e.g., hospitals).',
            'Shared Responsibility Model: Cloud provider secures "OF the cloud" (physical, hardware, hypervisor). Customer ALWAYS secures "IN the cloud" (data, accounts/IAM, classifications, endpoints).',
            'Embedded/IoT/OT devices often have weak defaults & long patch cycles—isolate them on dedicated VLANs! Encrypt and apply DLP when connecting to external cloud LLM/AI APIs.'
          ],
          example: 'When a company moves to SaaS email, the vendor secures the data center & OS patches, while the company MUST still manage MFA, user offboarding, permissions, and data protection.',
          examTrap: 'On the Shared Responsibility Model, you can outsource hardware/OS management—you can NEVER outsource accountability for your DATA!'
        }
      ],
      comparisons: [
        {
          id: 'd4-c1',
          title: 'OSI 7-Layer Model vs. TCP/IP 4-Layer Model',
          headers: ['OSI #', 'OSI Layer', 'TCP/IP Equivalent', 'PDU / Data Unit', 'Devices / Protocols'],
          rows: [
            ['7', 'Application', 'Application', 'Data', 'HTTP/HTTPS, DNS, SMTP, SSH'],
            ['6', 'Presentation', 'Application', 'Data', 'Encryption (TLS), JPEG, ASCII'],
            ['5', 'Session', 'Application', 'Data', 'Session setup/teardown, NetBIOS'],
            ['4', 'Transport', 'Transport', 'Segment / Datagram', 'TCP (reliable), UDP (fast), Ports'],
            ['3', 'Network', 'Internet', 'Packet', 'IPv4/IPv6, ICMP, Routers'],
            ['2', 'Data Link', 'Network Access', 'Frame', 'MAC address, Ethernet, Switches'],
            ['1', 'Physical', 'Network Access', 'Bits', 'Cables, fiber, Wi-Fi radio, hubs']
          ],
          takeaway: 'Know Layers 1–4 cold! Router = L3 (IP), Switch = L2 (MAC), Firewall = L3/L4 (NGFW goes to L7).'
        },
        {
          id: 'd4-c2',
          title: 'Essential Ports & Protocols: Secure vs. Insecure (High Yield!)',
          headers: ['Service', 'Insecure (Cleartext)', 'Port', 'Secure (Encrypted)', 'Port'],
          rows: [
            ['Web Browsing', 'HTTP', '80', 'HTTPS (TLS)', '443'],
            ['Remote Shell / CLI', 'Telnet', '23', 'SSH', '22'],
            ['File Transfer', 'FTP', '21', 'SFTP (over SSH)', '22'],
            ['Domain Name System', 'DNS (plain)', '53', 'DoH / DoT (DNS over TLS)', '443 / 853'],
            ['Remote Desktop', '—', '—', 'RDP (wrap in VPN!)', '3389'],
            ['Email Sending', 'SMTP (plain)', '25', 'SMTPS / Submission (TLS)', '465 / 587']
          ],
          takeaway: 'Classic multi-select question: SSH (22) & HTTPS (443) encrypt by default; Telnet (23), HTTP (80), FTP (21) send cleartext!'
        },
        {
          id: 'd4-c3',
          title: 'Network Security Devices: Firewall vs. IDS vs. IPS vs. SIEM vs. VPN',
          headers: ['Tool', 'Placement', 'Blocks Traffic?', 'Primary Job'],
          rows: [
            ['Firewall', 'Network border / segment', 'YES (rule-based)', 'Allow/deny traffic by IP, port, protocol, app'],
            ['NIDS', 'Passive (SPAN / TAP)', 'NO (Alerts only)', 'Detect suspicious signatures/anomalies'],
            ['NIPS', 'Inline (traffic passes through)', 'YES (Auto-drops)', 'Detect AND immediately block attacks'],
            ['SIEM', 'Central log server', 'NO (Correlates & alerts)', 'Aggregate logs from firewalls, EDR, AD, cloud'],
            ['VPN', 'Endpoint ↔ Gateway', 'N/A (Encrypts tunnel)', 'Secure remote access over untrusted Wi-Fi/Internet']
          ],
          takeaway: 'IDS = Smoke alarm (alerts). IPS = Sprinkler system (stops the fire automatically).'
        },
        {
          id: 'd4-c4',
          title: 'Cloud Service Models: IaaS vs. PaaS vs. SaaS',
          headers: ['Model', 'Customer Manages', 'Provider Manages', 'Real-World Examples'],
          rows: [
            ['IaaS (Infrastructure)', 'Data, IAM, Apps, Guest OS & patches', 'Hypervisor, servers, storage, facility', 'AWS EC2, Azure VMs, Google Compute'],
            ['PaaS (Platform)', 'Data, IAM, Custom App Code', 'OS, runtime, patching, hardware, facility', 'Heroku, Azure App Service, AWS Elastic Beanstalk'],
            ['SaaS (Software)', 'Data, User accounts/IAM, settings', 'Entire app, OS, servers, facility', 'Microsoft 365, Google Workspace, Salesforce']
          ],
          takeaway: 'Pizza analogy: IaaS = Rent kitchen/oven | PaaS = Pizza delivery (you pick toppings/data) | SaaS = Dine out at restaurant.'
        },
        {
          id: 'd4-c5',
          title: 'Cloud Deployment Models',
          headers: ['Deployment', 'Who Uses It?', 'Pros', 'Trade-offs'],
          rows: [
            ['Public Cloud', 'General public (multi-tenant)', 'Lowest upfront cost, instant elasticity', 'Shared hardware, strict config needed'],
            ['Private Cloud', 'One organization exclusively', 'Maximum control & compliance isolation', 'Highest cost & maintenance burden'],
            ['Hybrid Cloud', 'On-prem/Private + Public connected', 'Keep sensitive data local; burst compute', 'More complex networking & security'],
            ['Community Cloud', 'Shared by orgs with common compliance', 'Cost-sharing among peers (e.g. gov/health)', 'Less flexible than pure public cloud']
          ],
          takeaway: 'Bank keeping core PII on-prem while hosting its mobile app frontend in AWS = Hybrid Cloud.'
        },
        {
          id: 'd4-c6',
          title: 'Wireless Security & Common Network Attacks',
          headers: ['Protocol / Attack', 'Status / Type', 'Key Detail & Defense'],
          rows: [
            ['WEP', 'BROKEN — Never use', 'Trivially crackable in minutes (weak RC4/IV)'],
            ['WPA2 (AES-CCMP)', 'Legacy Standard (OK)', 'Strong AES; vulnerable to KRACK if unpatched'],
            ['WPA3 (SAE)', 'Current Best Practice', 'Stronger handshake, resists offline brute-force'],
            ['DDoS', 'Availability Attack', 'Floods server from botnet → Defend with CDN/rate limit'],
            ['On-Path / MitM / Evil Twin', 'Confidentiality/Integrity', 'Intercepts/relays traffic via rogue AP → Use VPN & HTTPS'],
            ['DNS Spoofing / Poisoning', 'Integrity Attack', 'Redirects domain to fake site → Use DNSSEC & HTTPS']
          ],
          takeaway: 'Always pick WPA3 over WPA2/WEP, and NEVER recommend WEP or Open Wi-Fi without VPN.'
        }
      ]
    },

    {
      id: 'd5',
      number: 5,
      title: 'Security Operations & Incident Response',
      shortTitle: 'SecOps & IR',
      weight: '17.3%',
      color: '#f43f5e',
      summary: 'Day-to-day security operations: data handling/classification/destruction, cryptography basics (symmetric, asymmetric, hashing, signatures), logging & SIEM, expanded Incident Response (IR) 6 phases, asset & change management, vulnerability scanning vs. pentesting, and social engineering / AI-driven threats.',
      diagramId: 'irLifecycle',
      diagramCaption: '6-Phase Incident Response Lifecycle: Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons Learned.',
      topics: [
        {
          id: 'd5-t1',
          title: 'Data Classification, Handling & Sanitization',
          keyPoints: [
            'Classify data by sensitivity (e.g., Public, Internal, Confidential, Restricted) to apply proportionate controls and encryption.',
            'Three Data States: At Rest (stored on disk/cloud → AES-256), In Transit (moving across network → TLS/SSH/VPN), In Use (loaded in RAM/CPU → confidential computing / enclaves).',
            'Data Retention keeps records only as long as legal/business rules require (reduces breach blast radius).',
            'Sanitization (NIST 800-88): Clear (overwrite logical data), Purge (make unrecoverable even in labs, e.g., degaussing/cryptographic erase), Destroy (physically shred/incinerate).'
          ],
          example: 'Decommissioning an SSD with Top Secret records? Physical shredding or pulverizing (Destroy) is strongest—note that degaussing does NOT work on SSDs (flash memory has no magnetic platters)!',
          examTrap: 'Deleting a file or formatting a drive does NOT sanitize it. Match the disposal method to data sensitivity and media type.'
        },
        {
          id: 'd5-t2',
          title: 'Cryptography Basics & Use Cases',
          keyPoints: [
            'Symmetric (AES, ChaCha20): ONE shared secret key. Very fast, ideal for bulk data (disks, VPN tunnels). Challenge: securely sharing the key.',
            'Asymmetric (RSA, ECC): Public/Private key pair. Slower, solves key distribution. Public key encrypts → Private key decrypts.',
            'Hashing (SHA-256, SHA-3): One-way fixed-length digest for INTEGRITY only (never decrypts!). Even a 1-bit change alters the entire hash.',
            'Digital Signature: Sender hashes message and signs hash with SENDER\'S PRIVATE key. Receiver verifies with SENDER\'S PUBLIC key → Integrity + Auth + Non-Repudiation.'
          ],
          example: 'HTTPS uses Asymmetric encryption (TLS handshake) to safely exchange a temporary Symmetric session key (AES), which then encrypts your actual web traffic rapidly!',
          examTrap: 'If the question asks to verify a file wasn\'t altered → Hashing. Keep a secret email private → Encryption. Prove sender can\'t deny sending → Digital Signature.'
        },
        {
          id: 'd5-t3',
          title: 'Incident Response (IR) 6-Phase Lifecycle',
          keyPoints: [
            '1. Preparation: Policies, IR team, playbooks, backups, SIEM, tabletop exercises (done BEFORE any incident).',
            '2. Detection & Analysis: Spot Indicators of Compromise (IOCs), review alerts/logs, confirm true positive vs. false positive, determine scope.',
            '3. Containment: Stop the bleeding! Isolate infected host from network (unplug Ethernet / disable Wi-Fi / VLAN quarantine) while preserving evidence.',
            '4. Eradication: Remove malware, delete unauthorized accounts, patch the root vulnerability.',
            '5. Recovery: Restore clean data from verified backups, test carefully, return to production with heightened monitoring.',
            '6. Lessons Learned: Blameless post-incident meeting to document timeline, root cause, and strengthen Preparation.'
          ],
          example: 'A finance PC is actively encrypting a shared drive with ransomware. FIRST action = Contain (isolate PC from network)—do NOT wipe it yet, or you lose evidence and it may keep spreading!',
          examTrap: 'Never wipe/reimage (Eradication) before isolating (Containment), and remember to collect volatile evidence safely before powering off if forensics are needed.'
        },
        {
          id: 'd5-t4',
          title: 'Asset Lifecycle, Change Management & Security Testing',
          keyPoints: [
            'You cannot protect what you don\'t know you have—maintain an accurate Hardware, Software, Cloud & AI Asset Inventory.',
            'Change Management prevents outages from reckless updates: Request (RFC) → Impact/Risk Review → CAB Approval → Test in Staging → Maintenance Window + Backout/Rollback Plan → Document.',
            'Vulnerability Scanning: Automated, non-intrusive sweep checking for known CVEs/misconfigs (finds potential flaws).',
            'Penetration Testing: Authorized human-led simulated attack exploiting flaws to prove real impact (requires written Rules of Engagement!).'
          ],
          example: 'A DBA installing an untested patch during peak hours and causing a 2-hour outage bypassed Change Management.',
          examTrap: 'A penetration test ALWAYS requires explicit written authorization and defined scope (Rules of Engagement) beforehand!'
        },
        {
          id: 'd5-t5',
          title: 'Logging, SIEM, Social Engineering & AI-Driven Threats',
          keyPoints: [
            'Security Operations Centers (SOCs) aggregate logs into a SIEM to correlate anomalies across servers, firewalls, identity, and cloud. Keep system clocks synced with NTP so timelines match!',
            'Social engineering exploits human psychology (urgency, fear, authority, secrecy, scarcity) rather than software bugs.',
            'Modern AI-enhanced threats: hyper-realistic deepfake voice calls (AI vishing), personalized spear phishing at scale, automated reconnaissance, and polymorphic malware.'
          ],
          example: 'CFO gets a phone call sounding EXACTLY like the CEO demanding an urgent confidential wire transfer → AI-enhanced vishing / deepfake social engineering. Defense: verify out-of-band on a known number!'
        }
      ],
      comparisons: [
        {
          id: 'd5-c1',
          title: 'Cryptography: Symmetric vs. Asymmetric vs. Hashing vs. Digital Signatures',
          headers: ['Mechanism', 'Keys Used', 'Reversible?', 'Security Goal(s)', 'Common Algorithms'],
          rows: [
            ['Symmetric', '1 shared secret key', 'Yes', 'Confidentiality (fast, bulk)', 'AES-256, ChaCha20'],
            ['Asymmetric', 'Public + Private key pair', 'Yes', 'Confidentiality + Key exchange', 'RSA, ECC, Diffie-Hellman'],
            ['Hashing', 'None (keyless)', 'NO (one-way!)', 'Integrity ONLY', 'SHA-256, SHA-3 (avoid MD5/SHA-1)'],
            ['Digital Signature', 'Sender Private signs / Public verifies', 'Verify only', 'Integrity + Auth + Non-Repudiation', 'RSA/ECDSA + SHA-256']
          ],
          takeaway: 'Encoding (Base64) ≠ Encryption! Encoding is for formatting, NOT security—anyone can decode it.'
        },
        {
          id: 'd5-c2',
          title: 'Data Sanitization Methods (NIST SP 800-88)',
          headers: ['Method', 'How It Works', 'Media Reusable?', 'Best For'],
          rows: [
            ['Clear', 'Overwrite storage with zeros / random data', 'Yes', 'Reassigning drives internally (low/med sensitivity)'],
            ['Purge', 'Degaussing (HDD) or Crypto Erase (SSD)', 'Sometimes (not after degauss)', 'Cloud/SSD retirement, higher sensitivity'],
            ['Destroy', 'Shredding, pulverizing, incinerating', 'NO (physically gone)', 'Top Secret / high-compliance end-of-life media']
          ],
          takeaway: 'Degaussing works on magnetic HDDs/tapes—it does NOT erase SSDs/USB flash drives!'
        },
        {
          id: 'd5-c3',
          title: 'Vulnerability Scan vs. Penetration Test vs. Security Audit',
          headers: ['Activity', 'Who / How?', 'Exploits Flaws?', 'Primary Output'],
          rows: [
            ['Vulnerability Scan', 'Automated tool (e.g., Nessus)', 'NO (detects only)', 'Ranked list of known CVEs & misconfigs'],
            ['Penetration Test', 'Authorized ethical hacker (manual + tools)', 'YES (proves impact)', 'Real-world attack path report + remediation'],
            ['Security Audit', 'Independent auditor', 'NO (reviews evidence)', 'Compliance pass/fail against policy/standard'],
            ['Red / Blue / Purple Team', 'Adversary sim / Defenders / Combined', 'Red: Yes', 'Realistic SOC readiness & detection tuning']
          ],
          takeaway: 'Run vulnerability scans frequently (weekly/continuous); run authorized pentests periodically (e.g., annually or after major changes).'
        },
        {
          id: 'd5-c4',
          title: 'Social Engineering & AI-Enhanced Threat Types',
          headers: ['Attack', 'Channel / Target', 'Example', 'Primary Defense'],
          rows: [
            ['Phishing', 'Mass email', 'Fake "Reset your bank password" blast', 'Training, email filters, MFA'],
            ['Spear Phishing', 'Targeted email (researched)', 'Email citing victim\'s real project & vendor', 'Verify sender out-of-band'],
            ['Whaling', 'Executives / VIPs', 'Urgent CFO wire-transfer email (BEC)', 'Dual-approval policy for transfers'],
            ['Vishing / AI Deepfake', 'Phone / Voice clone', 'AI-cloned CEO voice ordering secret transfer', 'Call back on known directory number'],
            ['Smishing', 'SMS / Text message', 'Fake parcel delivery link stealing logins', 'Never tap links; open official app'],
            ['Watering Hole', 'Compromised niche website', 'Infecting a site frequented by defense engineers', 'Browser patching, EDR, least privilege']
          ],
          takeaway: 'Whenever an attacker uses urgency + authority + secrecy ("Don\'t tell anyone!"), STOP and verify through a separate trusted channel!'
        }
      ]
    }
  ],

  flashcards: [
    { id: 'f1', domain: 'd1', front: 'What is the #1 highest-priority canon of the ISC2 Code of Ethics?', back: 'Protect society, the common good, necessary public trust and confidence, and the infrastructure.', example: 'Overrides employer instructions (Canon 3) if a flaw endangers public safety.' },
    { id: 'f2', domain: 'd1', front: 'Name the 4 ISC2 Code of Ethics canons in EXACT order.', back: '1. Protect society  2. Act honorably & legally  3. Serve principals (employer)  4. Advance the profession.', example: 'Mnemonic: S-H-E-P.' },
    { id: 'f3', domain: 'd1', front: 'Which element of the CIA triad is violated by an AI training data poisoning attack?', back: 'Integrity.', example: 'Mislabeled fraud records corrupt the model\'s accuracy and trustworthiness.' },
    { id: 'f4', domain: 'd1', front: 'What is Non-Repudiation?', back: 'Assurance that someone cannot deny sending a message or performing an action.', example: 'Achieved using a digital signature (signed with sender\'s private key).' },
    { id: 'f5', domain: 'd1', front: 'What is the formula for Risk?', back: 'Risk = Likelihood × Impact (of a Threat exploiting a Vulnerability).', example: 'Unpatched web server (vulnerability) + ransomware gang (threat) = risk.' },
    { id: 'f6', domain: 'd1', front: 'Buying cyber insurance is which risk treatment strategy?', back: 'Risk Transference (Sharing).', example: 'Transfers financial loss—never transfers regulatory accountability.' },
    { id: 'f7', domain: 'd1', front: 'What category and function is a SIEM alert for failed logins?', back: 'Technical (Logical) + Detective.', example: 'If it auto-locked the account, that would be Preventive.' },
    { id: 'f8', domain: 'd1', front: 'What category and function is a warning sign ("Authorized Personnel Only")?', back: 'Physical + Deterrent.', example: 'Discourages casual intrusion without physically blocking it.' },
    { id: 'f9', domain: 'd2', front: 'Which governance document is OPTIONAL (not mandatory)?', back: 'Guideline.', example: 'Policy, Standard, and Procedure are ALL mandatory.' },
    { id: 'f10', domain: 'd2', front: 'Policy vs. Standard vs. Procedure?', back: 'Policy = high-level intent ("what"). Standard = specific baseline ("AES-256"). Procedure = step-by-step ("how").', example: 'Configure TLS 1.3 step-by-step instructions = Procedure.' },
    { id: 'f11', domain: 'd2', front: 'RPO vs. RTO?', back: 'RPO = max tolerable DATA LOSS (back in time). RTO = max tolerable DOWNTIME (forward to restore).', example: 'Backups every 15 min = RPO 15m. Restore within 4 hrs = RTO 4h.' },
    { id: 'f12', domain: 'd2', front: 'Which DR site offers near-instant failover with real-time data sync?', back: 'Hot Site.', example: 'Warm = hardware ready, load backups. Cold = empty space + power/HVAC.' },
    { id: 'f13', domain: 'd2', front: 'What is the #1 FIRST priority during a data center fire?', back: 'Protecting human life and safely evacuating all personnel.', example: 'Human safety ALWAYS beats failover, logs, or compliance calls.' },
    { id: 'f14', domain: 'd2', front: 'Due Diligence vs. Due Care?', back: 'Due Diligence = knowing/assessing what should be done. Due Care = actually implementing the controls.', example: 'Risk assessment = Due Diligence; enabling disk encryption = Due Care.' },
    { id: 'f15', domain: 'd2', front: 'What is the least disruptive BC/DR exercise?', back: 'Checklist review or Tabletop exercise (verbal walkthrough in a conference room).', example: 'Never start with a Full Interruption test!' },
    { id: 'f16', domain: 'd3', front: 'Password + secret security question = how many MFA factors?', back: 'ONE (1). Both are "Something You Know" (Knowledge).', example: 'True MFA requires 2+ DIFFERENT factor categories.' },
    { id: 'f17', domain: 'd3', front: 'What are the 3 primary authentication factor categories?', back: 'Something You Know (password/PIN), Something You Have (token/badge), Something You Are (fingerprint/iris).', example: 'Password + authenticator OTP = 2 factors.' },
    { id: 'f18', domain: 'd3', front: 'Compare DAC, MAC, RBAC, and ABAC.', back: 'DAC = owner decides. MAC = central clearance labels. RBAC = job role. ABAC = dynamic context attributes.', example: 'Time-of-day + managed laptop + Finance group = ABAC.' },
    { id: 'f19', domain: 'd3', front: 'Least Privilege vs. Separation of Duties (SoD)?', back: 'Least Privilege = minimum rights per user/agent. SoD = split critical task across 2+ people.', example: 'Clerk creates payment + manager approves = SoD.' },
    { id: 'f20', domain: 'd3', front: 'Former employees still having active VPN access is a failure of which lifecycle phase?', back: 'Deprovisioning (Offboarding).', example: 'Lifecycle: Provisioning → Review/Update → Deprovisioning.' },
    { id: 'f21', domain: 'd3', front: 'Best preventive physical control to stop tailgating?', back: 'Access Control Vestibule (Mantrap) with interlocked doors.', example: 'Only one door opens at a time; weight/optical sensors verify 1 person.' },
    { id: 'f22', domain: 'd3', front: 'Tailgating vs. Piggybacking?', back: 'Tailgating = unauthorized entry WITHOUT employee knowledge. Piggybacking = WITH employee knowledge/consent.', example: 'Holding the door open for a stranger without checking a badge = piggybacking.' },
    { id: 'f23', domain: 'd4', front: 'Which common protocols encrypt traffic by default?', back: 'SSH (22), HTTPS (443), SFTP (22).', example: 'Telnet (23), HTTP (80), FTP (21) send cleartext!' },
    { id: 'f24', domain: 'd4', front: 'IDS vs. IPS?', back: 'IDS is passive and only ALERTS. IPS sits inline and actively BLOCKS/DROPS malicious traffic.', example: 'IDS = smoke alarm; IPS = fire sprinkler.' },
    { id: 'f25', domain: 'd4', front: 'Where should a public-facing web server be placed?', back: 'In a DMZ (Screened Subnet) between external and internal firewalls.', example: 'Keeps attackers away from the internal LAN & Active Directory.' },
    { id: 'f26', domain: 'd4', front: 'In SaaS, what does the CUSTOMER still own under Shared Responsibility?', back: 'Their data, user accounts/IAM permissions, classifications, and endpoints.', example: 'Provider handles hardware, hypervisor, OS, and application patching.' },
    { id: 'f27', domain: 'd4', front: 'IaaS vs. PaaS vs. SaaS — who patches the OS?', back: 'IaaS: Customer patches OS. PaaS & SaaS: Cloud Provider patches OS.', example: 'In PaaS you only deploy and secure your app code + data.' },
    { id: 'f28', domain: 'd4', front: 'What is the core motto of Zero Trust?', back: '"Never trust, always verify" — authenticate and authorize every user, device, and request regardless of location.', example: 'Even internal corporate LAN traffic is NOT implicitly trusted.' },
    { id: 'f29', domain: 'd4', front: 'Best defense for remote employees using public café Wi-Fi against Evil Twin / MitM?', back: 'Use a VPN (encrypted tunnel) + HTTPS.', example: 'Prevents rogue access point operators from intercepting credentials.' },
    { id: 'f30', domain: 'd5', front: 'Put the 6 Incident Response phases in exact order.', back: '1. Preparation → 2. Detection & Analysis → 3. Containment → 4. Eradication → 5. Recovery → 6. Lessons Learned.', example: 'Always Contain (isolate) BEFORE Eradicate (wipe/reimage)!' },
    { id: 'f31', domain: 'd5', front: 'Symmetric vs. Asymmetric vs. Hashing?', back: 'Symmetric (AES): 1 key, fast bulk. Asymmetric (RSA): key pair, exchange. Hashing (SHA-256): one-way integrity only.', example: 'Verifying a patch wasn\'t tampered with = SHA-256 hash.' },
    { id: 'f32', domain: 'd5', front: 'Does a digital signature provide Confidentiality?', back: 'NO. It provides Integrity, Authentication, and Non-Repudiation only.', example: 'Combine with encryption if you also need Confidentiality.' },
    { id: 'f33', domain: 'd5', front: 'Why should system clocks across servers & firewalls be synced with NTP?', back: 'So SIEM log timestamps align accurately during incident investigations and forensics.', example: 'Out-of-sync clocks break attack timelines!' },
    { id: 'f34', domain: 'd5', front: 'Vulnerability Scan vs. Penetration Test?', back: 'Vuln scan = automated detection of known flaws. Pentest = authorized human-led exploitation proving real impact.', example: 'Pentest always requires written Rules of Engagement first.' },
    { id: 'f35', domain: 'd5', front: 'Does degaussing securely erase an SSD (flash drive)?', back: 'NO! Degaussing only works on magnetic media (HDDs/tapes). Use cryptographic erase or physical shredding for SSDs.', example: 'Destroy = shred/incinerate (cannot reuse media).' }
  ]
};
