/* Domain 2: Security Governance — 22 Unique Questions (17.6% weight)
   Difficulty: 1 (Foundational: 7) · 2 (Standard: 9) · 3 (Hard/Scenario: 6)
*/
window.ISC2QuestionsD2 = [
  {
    id: 'd2-q1', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'Which type of governance document provides detailed, step-by-step instructions for a network technician to harden a new firewall before placing it into production?',
    options: ['Policy', 'Standard', 'Procedure', 'Guideline'],
    answer: 2,
    explanation: 'Procedures provide mandatory step-by-step "how-to" instructions. Policy = high-level mandatory intent; Standard = mandatory specific baselines (e.g. AES-256); Guideline = optional best practices.'
  },
  {
    id: 'd2-q2', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'A hospital\'s Business Impact Analysis (BIA) establishes that its electronic health record system must be restored within 4 hours of an outage, and the organization can tolerate losing no more than 15 minutes of recent patient transactions. What are the RTO and RPO?',
    options: [
      'RTO = 15 minutes; RPO = 4 hours',
      'RTO = 4 hours; RPO = 15 minutes',
      'RTO = 4 hours; MTTR = 15 minutes',
      'RPO = 4 hours; MTBF = 15 minutes'
    ],
    answer: 1,
    explanation: 'RTO (Recovery Time Objective) measures maximum tolerable DOWNTIME forward until restoration (4 hours). RPO (Recovery Point Objective) measures maximum tolerable DATA LOSS back to the last backup (15 minutes).'
  },
  {
    id: 'd2-q3', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'An online financial platform requires near-instant failover during a regional disaster and maintains a secondary facility equipped with identical servers, pre-installed applications, and real-time data replication. Which type of disaster recovery site is this?',
    options: ['Cold site', 'Warm site', 'Hot site', 'Reciprocal agreement'],
    answer: 2,
    explanation: 'A Hot Site has duplicate hardware, installed applications, and real-time/near-real-time data sync for rapid failover. Warm = hardware ready, backups must be loaded. Cold = empty room with power/HVAC only.'
  },
  {
    id: 'd2-q4', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'A major electrical fire breaks out in a company\'s headquarters building, which houses the primary data center. What is the FIRST priority for the Business Continuity and Disaster Recovery team?',
    options: [
      'Initiating failover to the secondary disaster recovery site',
      'Protecting human life and ensuring all personnel evacuate safely',
      'Notifying regulatory authorities and key customers of the outage',
      'Preserving hardware logs for the post-incident investigation'
    ],
    answer: 1,
    explanation: 'Human life and safety ALWAYS come first on every ISC2 exam—before failover, data recovery, compliance notifications, or forensics.'
  },
  {
    id: 'd2-q5', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'Employees in the customer support department have begun pasting confidential client records into a free public generative AI chatbot to draft replies faster. What is the BEST administrative control the organization should implement FIRST?',
    options: [
      'Disconnect the customer support department from the internet permanently',
      'Establish and communicate an AI Acceptable Use Policy supported by security awareness training',
      'Deploy a dedicated on-premises GPU cluster immediately',
      'Immediately terminate every employee who accessed the chatbot'
    ],
    answer: 1,
    explanation: 'The question asks for the BEST administrative control FIRST. Creating a clear AI Acceptable Use Policy paired with awareness training addresses the root governance and behavioral gap proportionately.'
  },
  {
    id: 'd2-q6', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'A company\'s leadership wants to test its updated Disaster Recovery plan with zero risk of disrupting live customer systems. Which testing method is BEST suited as a first step?',
    options: [
      'Full interruption test',
      'Parallel failover test cutting over live DNS',
      'Tabletop exercise',
      'Unannounced data center power shutdown'
    ],
    answer: 2,
    explanation: 'A Tabletop exercise is a low-cost, zero-impact verbal walkthrough in a conference room that uncovers role confusion and communication gaps before advancing to more disruptive tests.'
  },
  {
    id: 'd2-q7', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'Conducting a thorough risk assessment to understand which laptops lack full-disk encryption demonstrates ______, while actually deploying BitLocker across every laptop demonstrates ______.',
    options: [
      'Due care; due diligence',
      'Due diligence; due care',
      'Non-repudiation; accountability',
      'Risk avoidance; risk transference'
    ],
    answer: 1,
    explanation: 'Due Diligence is researching, assessing, and knowing what needs to be done. Due Care is taking reasonable action to actually implement and maintain the controls.'
  },
  {
    id: 'd2-q8', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'Which governance document is generally considered OPTIONAL (non-mandatory) recommended best practice?',
    options: ['Policy', 'Standard', 'Procedure', 'Guideline'],
    answer: 3,
    explanation: 'Policies, Standards, and Procedures are ALL mandatory. Guidelines provide flexible, recommended best practices when no rigid standard is mandated.'
  },
  {
    id: 'd2-q9', domain: 'd2', difficulty: 2, type: 'match',
    prompt: 'Match each regulatory or industry standard to what it PRIMARILY governs.',
    choices: ['GDPR', 'HIPAA', 'PCI-DSS', 'ISO/IEC 27001'],
    pairs: [
      { item: 'Personal data privacy rights of European Union residents', answer: 'GDPR' },
      { item: 'Protected Health Information (PHI) handled by U.S. hospitals', answer: 'HIPAA' },
      { item: 'Storage, processing, and transmission of payment card data', answer: 'PCI-DSS' },
      { item: 'International auditable Information Security Management System (ISMS)', answer: 'ISO/IEC 27001' }
    ],
    explanation: 'GDPR = EU personal data law. HIPAA = US healthcare privacy law. PCI-DSS = payment card industry standard. ISO/IEC 27001 = global ISMS certification standard.'
  },
  {
    id: 'd2-q10', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'A dashboard shows that the percentage of employees clicking simulated phishing emails jumped from 4% to 19% over the last two quarters. In risk governance, what type of metric is this phishing click rate?',
    options: [
      'Key Risk Indicator (KRI)',
      'Mean Time Between Failures (MTBF)',
      'Recovery Point Objective (RPO)',
      'Annualized Rate of Occurrence (ARO)'
    ],
    answer: 0,
    explanation: 'Key Risk Indicators (KRIs) act as early-warning metrics signaling rising risk exposure so leadership can act before an actual breach occurs.'
  },
  {
    id: 'd2-q11', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'What is the PRIMARY difference between Business Continuity (BC) and Disaster Recovery (DR)?',
    options: [
      'BC keeps critical business operations running; DR focuses on restoring IT systems and data',
      'DR is written by HR; BC is only for firewall hardware',
      'BC applies only after a cyberattack; DR applies only to earthquakes',
      'There is no difference; they are legally identical'
    ],
    answer: 0,
    explanation: 'Business Continuity (BC) ensures people and critical business functions keep operating (often via workarounds). Disaster Recovery (DR) restores IT infrastructure, servers, networks, and data.'
  },
  {
    id: 'd2-q12', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'A small nonprofit with limited budget needs an alternate office space with power, cooling, and network wiring ready—but is willing to spend two weeks purchasing and setting up servers if a hurricane destroys its building. Which DR site matches their budget and tolerance?',
    options: ['Hot site', 'Warm site', 'Cold site', 'Active-active cluster'],
    answer: 2,
    explanation: 'A Cold Site provides only an empty facility with power, HVAC, and network drops—cheapest to maintain, but takes weeks to populate with hardware and restore data.'
  },
  {
    id: 'd2-q13', domain: 'd2', difficulty: 3, type: 'single',
    prompt: 'During a Business Impact Analysis (BIA), which relationship between Maximum Tolerable Downtime (MTD) and Recovery Time Objective (RTO) MUST always hold true for the business to survive?',
    options: [
      'RTO must be strictly greater than MTD',
      'RTO must be less than or equal to MTD',
      'RPO must always exceed MTD',
      'MTTR must always be zero'
    ],
    answer: 1,
    explanation: 'MTD (or MTPD) is the absolute longest an outage can last before irreversible harm occurs. Therefore, your restoration target (RTO) must ALWAYS be less than or equal to MTD!'
  },
  {
    id: 'd2-q14', domain: 'd2', difficulty: 3, type: 'single',
    prompt: 'An organization experiences a severe payroll breach affecting 80,000 European Union residents. Under GDPR, within what timeframe must the organization generally notify the relevant supervisory authority?',
    options: ['24 hours', '72 hours', '30 days', '90 days'],
    answer: 1,
    explanation: 'GDPR requires controllers to notify the supervisory authority without undue delay—and where feasible, within 72 hours of becoming aware of a personal data breach posing a risk to individuals.'
  },
  {
    id: 'd2-q15', domain: 'd2', difficulty: 2, type: 'order',
    prompt: 'Order these BC/DR test types from LEAST disruptive (#1) to MOST disruptive (#4) to live production operations.',
    items: [
      'Full interruption test',
      'Checklist / read-through review',
      'Parallel test',
      'Tabletop exercise'
    ],
    answer: [1, 3, 2, 0],
    explanation: 'Best practice progresses from zero disruption upward: (1) Checklist review → (2) Tabletop exercise → (3) Parallel test → (4) Full interruption test.'
  },
  {
    id: 'd2-q16', domain: 'd2', difficulty: 1, type: 'single',
    prompt: 'A manufacturer tracks how many hours, on average, a server hard drive operates before failing. Which metric is this?',
    options: ['MTBF (Mean Time Between Failures)', 'MTTR (Mean Time To Repair)', 'RTO', 'RPO'],
    answer: 0,
    explanation: 'MTBF measures expected reliability/uptime between failures. MTTR measures average time needed to repair/restore after a failure.'
  },
  {
    id: 'd2-q17', domain: 'd2', difficulty: 3, type: 'single',
    prompt: 'Before renewing a contract with a cloud payroll vendor that stores employee bank details, governance best practice requires evaluating the vendor\'s SOC 2 Type II report, breach history, and security clauses in the contract. What governance process is this?',
    options: ['Third-party / vendor risk management', 'Degaussing', 'Packet sniffing', 'Penetration testing'],
    answer: 0,
    explanation: 'Third-party / supply-chain risk management verifies that vendors and SaaS providers meet your security, privacy, and compliance obligations before sharing sensitive data.'
  },
  {
    id: 'd2-q18', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'A company writes a brand-new Information Security Policy, stores it in an unlinked SharePoint folder, and never informs employees or asks them to acknowledge it. What is the MOST significant flaw?',
    options: [
      'Policies must be printed on neon paper',
      'A policy has little effectiveness unless communicated, understood, acknowledged, and enforced',
      'Policies should contain step-by-step firewall CLI commands',
      'Policies only apply to IT administrators'
    ],
    answer: 1,
    explanation: 'Governance documents only shape security culture when leadership sponsors them, distributes them, tracks acknowledgment, trains staff, and reviews them periodically.'
  },
  {
    id: 'd2-q19', domain: 'd2', difficulty: 3, type: 'multi',
    prompt: 'Which TWO elements are MOST appropriate to include in an enterprise AI Governance framework? (Choose TWO.)',
    options: [
      'An Acceptable Use Policy defining what data may or may not be entered into external AI tools',
      'A rule prohibiting all employees from ever using passwords',
      'Periodic review of automated AI decisions for accuracy, bias, and compliance obligations',
      'Sharing proprietary source code in public LLM prompts for free debugging',
      'Removing all audit logs for AI API calls to save disk space'
    ],
    answer: [0, 2],
    explanation: 'Effective AI governance relies on clear Acceptable Use Policies (protecting IP/PII), classification rules, audit logging, and ongoing human review for accuracy, bias, and regulatory compliance.'
  },
  {
    id: 'd2-q20', domain: 'd2', difficulty: 2, type: 'single',
    prompt: 'In the governance hierarchy, which statement would BEST be classified as a **Standard** rather than a Policy or Procedure?',
    options: [
      '"The organization is committed to safeguarding customer confidentiality."',
      '"All production databases must use AES-256 encryption at rest and TLS 1.3 in transit."',
      '"Step 1: SSH to db01. Step 2: Edit postgresql.conf. Step 3: Restart postgresql."',
      '"Consider rotating API keys more frequently when working on high-risk apps."'
    ],
    answer: 1,
    explanation: 'A Standard defines mandatory, uniform technical or operational baselines (AES-256, TLS 1.3). Broad intent = Policy; step-by-step = Procedure; optional suggestion = Guideline.'
  },
  {
    id: 'd2-q21', domain: 'd2', difficulty: 3, type: 'single',
    prompt: 'Which stakeholder group should bear ultimate accountability for approving a company\'s overall cybersecurity risk appetite and funding the Business Continuity program?',
    options: [
      'Tier 1 help desk analysts',
      'Executive management and the Board of Directors',
      'External penetration testers',
      'Building janitorial staff'
    ],
    answer: 1,
    explanation: 'Security governance flows from the top down: executive leadership and the Board set risk appetite, provide funding, enforce accountability, and align security with business objectives.'
  },
  {
    id: 'd2-q22', domain: 'd2', difficulty: 3, type: 'single',
    prompt: 'A retail company has a warm DR site with servers installed and racked, but backups are shipped only once every 24 hours. During an outage, it takes 8 hours to load backups and resume sales. What are the effective RPO and RTO of this setup?',
    options: [
      'RPO ≈ 8 hours; RTO ≈ 24 hours',
      'RPO ≈ 24 hours; RTO ≈ 8 hours',
      'RPO ≈ 0 hours; RTO ≈ 0 hours',
      'RPO ≈ 15 minutes; RTO ≈ 24 hours'
    ],
    answer: 1,
    explanation: 'With daily backups, up to 24 hours of transactions can be lost (RPO = 24 hrs). Taking 8 hours to bring systems back online gives an RTO of 8 hrs.'
  }
];
