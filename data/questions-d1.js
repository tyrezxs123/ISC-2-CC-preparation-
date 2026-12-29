/* Domain 1: Security Principles — 30 Unique Questions (24.0% weight)
   Difficulty: 1 (Foundational: 10) · 2 (Standard: 12) · 3 (Hard/Scenario: 8)
*/
window.ISC2QuestionsD1 = [
  {
    id: 'd1-q1', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'A cybersecurity analyst discovers a critical software flaw in their employer\'s connected medical device that could physically harm patients. Senior leadership instructs the analyst to keep the flaw confidential until the next scheduled release in three months. According to the ISC2 Code of Ethics, which canon takes the HIGHEST priority?',
    options: [
      'Provide diligent and competent service to principals',
      'Protect society, the common good, necessary public trust and confidence, and the infrastructure',
      'Act honorably, honestly, justly, responsibly, and legally',
      'Advance and protect the profession'
    ],
    answer: 1,
    explanation: 'The ISC2 Code of Ethics canons are strictly ordered: (1) Protect society/common good, (2) Act honorably/legally, (3) Provide diligent service to principals (employer), (4) Advance the profession. Protecting human safety and society ALWAYS overrides employer instructions.'
  },
  {
    id: 'd1-q2', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'A bank requires finance officers to digitally sign wire transfer approvals using their private cryptographic keys. Which pair of security concepts does this control PRIMARILY enforce?',
    options: [
      'Confidentiality and Availability',
      'Availability and Accounting',
      'Integrity and Non-repudiation',
      'Privacy and Authorization'
    ],
    answer: 2,
    explanation: 'Digital signatures sign a hash of the transaction with the sender\'s private key, proving the message was not altered (Integrity) and that the sender cannot deny signing it (Non-repudiation). Signing alone does NOT encrypt content or provide Confidentiality.'
  },
  {
    id: 'd1-q3', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'After conducting a risk assessment on a legacy inventory server, management determines that the cost of upgrading and securing it exceeds the value of the asset. Instead, the organization purchases a cyber liability insurance policy to cover potential financial losses. Which risk treatment strategy is this?',
    options: [
      'Risk avoidance',
      'Risk mitigation',
      'Risk acceptance',
      'Risk transference'
    ],
    answer: 3,
    explanation: 'Purchasing cyber insurance shifts the financial impact of a potential loss to a third party (Risk transference/sharing). Note that it transfers financial burden—not legal/regulatory accountability.'
  },
  {
    id: 'd1-q4', domain: 'd1', difficulty: 1, type: 'match',
    prompt: 'Match each security control (1–4) to its correct security control category.',
    choices: ['Administrative', 'Technical', 'Physical'],
    pairs: [
      { item: 'Annual phishing awareness training for all staff', answer: 'Administrative' },
      { item: 'Biometric fingerprint lock on a server room door', answer: 'Physical' },
      { item: 'Endpoint Detection and Response (EDR) agent on laptops', answer: 'Technical' },
      { item: 'Acceptable Use Policy (AUP) signed during onboarding', answer: 'Administrative' }
    ],
    explanation: 'Training and policies guide people and processes (Administrative). Physical locks, doors, guards, and fences protect tangible spaces (Physical). Software/hardware like EDR, firewalls, and encryption are Technical (Logical).'
  },
  {
    id: 'd1-q5', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'A SIEM rule triggers an alert to the Security Operations Center (SOC) whenever an administrator account has five consecutive failed login attempts within two minutes, but it does not lock the account automatically. What functional type of control is this SIEM alert?',
    options: ['Preventive', 'Detective', 'Corrective', 'Deterrent'],
    answer: 1,
    explanation: 'Alerts and logs identify suspicious activity during or after it occurs (Detective). Automatically locking the account would be Preventive; restoring a damaged system would be Corrective.'
  },
  {
    id: 'd1-q6', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'An attacker secretly injects manipulated and mislabeled records into an organization\'s machine learning training dataset so the resulting fraud-detection AI fails to flag fraudulent payments. Which element of the CIA triad is MOST directly compromised?',
    options: ['Confidentiality', 'Availability', 'Integrity', 'Non-repudiation'],
    answer: 2,
    explanation: 'Data poisoning tampers with training data so the AI produces corrupted or untrustworthy predictions, directly violating Integrity.'
  },
  {
    id: 'd1-q7', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'A newly disclosed unpatched software flaw in an organization\'s public-facing web server is BEST classified as a:',
    options: ['Threat', 'Vulnerability', 'Risk', 'Residual control'],
    answer: 1,
    explanation: 'A weakness or flaw in a system is a Vulnerability. The attacker or exploit targeting it is a Threat, and Likelihood × Impact of exploitation is Risk.'
  },
  {
    id: 'd1-q8', domain: 'd1', difficulty: 2, type: 'match',
    prompt: 'Match each organizational decision to the corresponding Risk Treatment strategy.',
    choices: ['Avoid', 'Mitigate', 'Transfer', 'Accept'],
    pairs: [
      { item: 'Shutting down an insecure, rarely used legacy web portal permanently', answer: 'Avoid' },
      { item: 'Deploying MFA and patching critical vulnerabilities on email servers', answer: 'Mitigate' },
      { item: 'Purchasing cyber breach insurance to cover ransomware recovery costs', answer: 'Transfer' },
      { item: 'Formally signing off to keep a low-value internal test blog as-is', answer: 'Accept' }
    ],
    explanation: 'Avoid = stop the activity. Mitigate = add controls to reduce risk. Transfer = shift financial burden (insurance). Accept = acknowledge residual risk with no extra action (management approval required).'
  },
  {
    id: 'd1-q9', domain: 'd1', difficulty: 2, type: 'order',
    prompt: 'Place the four ISC2 Code of Ethics canons in STRICT order of priority from HIGHEST (#1) to LOWEST (#4).',
    items: [
      'Advance and protect the profession',
      'Provide diligent and competent service to principals',
      'Protect society, the common good, necessary public trust and confidence, and the infrastructure',
      'Act honorably, honestly, justly, responsibly, and legally'
    ],
    answer: [2, 3, 1, 0],
    explanation: 'Remember S-H-E-P: (1) Society & common good → (2) Honorably & legally → (3) Employer/principals → (4) Profession.'
  },
  {
    id: 'd1-q10', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'A distributed denial-of-service (DDoS) attack floods an e-commerce website with millions of bogus requests per second, preventing legitimate shoppers from completing purchases. Which pillar of the CIA triad is PRIMARILY impacted?',
    options: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'],
    answer: 2,
    explanation: 'DDoS attacks exhaust bandwidth or compute resources so legitimate users cannot access the service, directly attacking Availability.'
  },
  {
    id: 'd1-q11', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'A payroll database is accidentally left publicly readable on the internet, exposing employee salaries and Social Security numbers to unauthorized viewers. Which element of the CIA triad has been breached?',
    options: ['Confidentiality', 'Integrity', 'Availability', 'Resilience'],
    answer: 0,
    explanation: 'Unauthorized disclosure or viewing of sensitive personal data directly breaches Confidentiality (and Privacy).'
  },
  {
    id: 'd1-q12', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'In the AAA security framework, which component determines what actions and resources an authenticated user is ALLOWED to access?',
    options: ['Accounting', 'Auditing', 'Authorization', 'Authentication'],
    answer: 2,
    explanation: 'Authentication verifies identity ("who are you?"). Authorization enforces permissions ("what can you do?"). Accounting logs actions performed ("what did you do?").'
  },
  {
    id: 'd1-q13', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'A company posts bright warning signs stating "Authorized Personnel Only — 24/7 Video Surveillance" on a data center perimeter fence. What functional type of control is the warning sign itself?',
    options: ['Preventive', 'Deterrent', 'Corrective', 'Compensating'],
    answer: 1,
    explanation: 'Warning signs and exterior lighting discourage casual attackers psychologically without physically stopping them (Deterrent). The fence is preventive/deterrent; CCTV cameras are detective.'
  },
  {
    id: 'd1-q14', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'An organization implements full-disk encryption, MFA, and network segmentation on a critical server, reducing breach likelihood substantially. However, a small chance of a zero-day exploit still remains. What is this remaining risk called?',
    options: ['Inherent risk', 'Residual risk', 'Transferred risk', 'Zero risk'],
    answer: 1,
    explanation: 'Inherent risk is risk BEFORE controls. Residual risk is the risk remaining AFTER security controls are applied. Security never reduces risk to absolute zero.'
  },
  {
    id: 'd1-q15', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'An asset is valued at $200,000 (AV). A flood has an Exposure Factor (EF) of 25% and occurs once every 5 years (ARO = 0.2). What is the Annualized Loss Expectancy (ALE) for this risk?',
    options: ['$5,000', '$10,000', '$50,000', '$100,000'],
    answer: 1,
    explanation: 'SLE = AV × EF = $200,000 × 0.25 = $50,000. ALE = SLE × ARO = $50,000 × 0.2 = $10,000 per year. Any safeguard costing more than $10,000/yr would not be cost-effective for this risk alone.'
  },
  {
    id: 'd1-q16', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'A legacy industrial control system cannot run modern antivirus software because it would crash the controller. Instead, security isolates the controller on a dedicated VLAN with strict firewall rules and application allow-listing. What type of control is this workaround?',
    options: ['Deterrent control', 'Compensating control', 'Directive control', 'Residual control'],
    answer: 1,
    explanation: 'A compensating control provides an alternative safeguard that achieves comparable risk reduction when the primary/preferred control (antivirus) is technically infeasible.'
  },
  {
    id: 'd1-q17', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'A startup wants to ensure its new customer-facing AI chatbot cannot be tricked by malicious user prompts into revealing its hidden system instructions or other customers\' private chat history. What AI-specific attack is the startup defending against?',
    options: ['Prompt injection', 'ARP spoofing', 'BGP hijacking', 'Watering hole'],
    answer: 0,
    explanation: 'Prompt injection crafts malicious inputs to override an LLM\'s intended instructions, potentially leaking system prompts, confidential RAG data, or triggering unauthorized tool actions.'
  },
  {
    id: 'd1-q18', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'An ISC2 member observes a close friend and coworker submitting falsified penetration test hours to bill a client unfairly. The coworker asks the member to stay quiet "for the good of the team." Which ISC2 Code of Ethics canon is MOST directly violated by staying quiet?',
    options: [
      'Canon 1 — Protect society and the infrastructure',
      'Canon 2 — Act honorably, honestly, justly, responsibly, and legally',
      'Canon 4 — Advance and protect the profession',
      'None, because no system data was breached'
    ],
    answer: 1,
    explanation: 'Billing fraud violates honesty, justice, and legality under Canon 2 ("Act honorably, honestly, justly, responsibly, and legally").'
  },
  {
    id: 'd1-q19', domain: 'd1', difficulty: 2, type: 'multi',
    prompt: 'Which TWO statements accurately describe Privacy and Personally Identifiable Information (PII)? (Choose TWO.)',
    options: [
      'Data minimization means collecting only the personal data strictly necessary for a defined purpose',
      'PII only includes financial credit card numbers and never includes email addresses or biometrics',
      'Pseudonymization or masking helps limit exposure of sensitive PII in test environments',
      'Privacy and Security are identical concepts; encryption alone guarantees legal privacy compliance',
      'Keeping all customer personal data forever reduces privacy risk'
    ],
    answer: [0, 2],
    explanation: 'Data minimization reduces exposure by collecting only what is needed, and masking/pseudonymization protects PII in non-production environments. Privacy also requires lawful basis, consent, retention limits, and user rights—not just encryption.'
  },
  {
    id: 'd1-q20', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'During a risk assessment, a team ranks risks as "High," "Medium," or "Low" based on expert workshops rather than dollar calculations. What type of risk assessment is this?',
    options: ['Quantitative', 'Qualitative', 'Deterministic', 'Automated'],
    answer: 1,
    explanation: 'Qualitative risk assessments use descriptive scales (High/Medium/Low) and expert judgment; Quantitative assessments use numeric financial values (AV, EF, SLE, ARO, ALE).'
  },
  {
    id: 'd1-q21', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'Which control pairing represents a CORRECTIVE security control?',
    options: [
      'Restoring corrupted production servers from clean offline backups after ransomware',
      'Posting a security awareness poster in the break room',
      'Requiring MFA to sign in to cloud email',
      'Reviewing firewall logs once a week for anomalies'
    ],
    answer: 0,
    explanation: 'Corrective controls repair, recover, or restore systems back to normal operation AFTER an incident occurs. Posters = deterrent; MFA = preventive; log review = detective.'
  },
  {
    id: 'd1-q22', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'A software vendor\'s annual loss expectancy for a vulnerability is $18,000. A security tool fully eliminates the risk and costs $35,000 per year to license and operate. From a sound risk management perspective, what should management do?',
    options: [
      'Purchase the tool immediately regardless of cost',
      'Evaluate lower-cost compensating/mitigating controls because the safeguard cost exceeds the risk value',
      'Fire the security team for identifying an expensive risk',
      'Hide the vulnerability report from auditors'
    ],
    answer: 1,
    explanation: 'A foundational risk management rule: the cost of a security control should NOT exceed the annualized value of the risk it mitigates (unless required by law/safety).'
  },
  {
    id: 'd1-q23', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'An organization allows autonomous AI agents to create support tickets and query internal knowledge bases via APIs. Which AAA requirement is MOST critical to investigate after an AI agent accidentally exposes confidential HR text?',
    options: [
      'Accounting (detailed audit logs tying actions to the specific AI agent identity)',
      'Deterrence (warning banners on the login screen)',
      'Redundancy (dual power supplies)',
      'Availability (load balancing across regions)'
    ],
    answer: 0,
    explanation: 'Autonomous AI agents must have unique identities and full Accounting/auditing logs so investigators can trace exactly which prompts, API calls, and data records the agent accessed.'
  },
  {
    id: 'd1-q24', domain: 'd1', difficulty: 1, type: 'single',
    prompt: 'Which concept ensures that a single point of failure in a power supply or internet link does NOT bring down a hospital\'s critical monitoring system?',
    options: ['Non-repudiation', 'Redundancy', 'Steganography', 'Obfuscation'],
    answer: 1,
    explanation: 'Redundancy duplicates critical components (dual ISPs, dual PSUs, RAID, clustering) to eliminate single points of failure and maintain Availability.'
  },
  {
    id: 'd1-q25', domain: 'd1', difficulty: 2, type: 'match',
    prompt: 'Match each security risk term to its best real-world analogy.',
    choices: ['Asset', 'Vulnerability', 'Threat', 'Risk'],
    pairs: [
      { item: 'A valuable jewelry collection stored inside a home', answer: 'Asset' },
      { item: 'A broken latch on a ground-floor window', answer: 'Vulnerability' },
      { item: 'A neighborhood burglar looking for easy targets', answer: 'Threat' },
      { item: 'The likelihood and financial loss if the burglar enters via that window', answer: 'Risk' }
    ],
    explanation: 'Asset = what has value. Vulnerability = weakness. Threat = potential harm/actor. Risk = likelihood × impact of the threat exploiting the vulnerability.'
  },
  {
    id: 'd1-q26', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'A senior security engineer notices that an intern accidentally pushed a database secret to a public GitHub repo. Before rotating the key and notifying management, the engineer posts screenshots mocking the intern on social media. Which ISC2 Code of Ethics canon does this behavior violate?',
    options: [
      'Canon 4 — Advance and protect the profession',
      'Canon 1 — Protect infrastructure only',
      'None, because public shaming motivates better coding',
      'Canon 3 — Only because GitHub is a third party'
    ],
    answer: 0,
    explanation: 'Publicly mocking a junior colleague instead of mentoring them professionally undermines both the profession\'s integrity and collegial stewardship (Canon 4, and also acts dishonorably under Canon 2).'
  },
  {
    id: 'd1-q27', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'A financial firm masks production credit card numbers inside its development database so developers can test code realistically without viewing real card numbers. Which security control category and primary CIA goal does this achieve?',
    options: [
      'Physical control; Availability',
      'Technical control; Confidentiality',
      'Administrative control; Non-repudiation',
      'Deterrent control; Integrity'
    ],
    answer: 1,
    explanation: 'Data masking/tokenization is a Technical (logical) control that protects Confidentiality and Privacy by preventing unauthorized exposure of real sensitive values.'
  },
  {
    id: 'd1-q28', domain: 'd1', difficulty: 2, type: 'single',
    prompt: 'Which of the following is the BEST example of an **Integrity** control?',
    options: [
      'Encrypting an email attachment with AES-256',
      'Publishing a SHA-256 checksum alongside a downloadable software installer',
      'Deploying a standby generator for a data center',
      'Installing a privacy filter on a laptop screen'
    ],
    answer: 1,
    explanation: 'A SHA-256 checksum (hash) lets users confirm the installer was not altered or corrupted (Integrity). AES and privacy filters protect Confidentiality; generators protect Availability.'
  },
  {
    id: 'd1-q29', domain: 'd1', difficulty: 3, type: 'single',
    prompt: 'A company adopts a new AI customer-scoring tool that silently rejects applicants from a specific postal code without any human oversight or documentation. From a security principles and ethics perspective, what is the PRIMARY concern?',
    options: [
      'Bandwidth consumption',
      'Algorithmic bias, fairness, transparency, and privacy accountability',
      'Cable shielding standards',
      'Degaussing schedules'
    ],
    answer: 1,
    explanation: 'AI governance and ethics require transparency, fairness (checking for harmful bias), privacy, and human accountability for automated decisions affecting people.'
  },
  {
    id: 'd1-q30', domain: 'd1', difficulty: 3, type: 'multi',
    prompt: 'Which TWO statements about Risk Acceptance are TRUE in enterprise security governance? (Choose TWO.)',
    options: [
      'A junior help desk technician can verbally accept high cybersecurity risks on behalf of the CEO',
      'Formal risk acceptance should be documented, time-bound, and periodically re-evaluated',
      'Only authorized senior business/risk owners should formally accept residual risk',
      'Risk acceptance means the organization installs redundant firewalls and IPS sensors',
      'Once a risk is accepted, it never needs to be reviewed again even if the threat landscape changes'
    ],
    answer: [1, 2],
    explanation: 'Risk acceptance requires formal authorization by accountable business/risk owners and must be documented with review dates because threats, asset values, and regulations change over time.'
  }
];
