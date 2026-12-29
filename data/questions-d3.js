/* Domain 3: Identity & Access Management (IAM) — 25 Unique Questions (20.0% weight)
   Difficulty: 1 (Foundational: 8) · 2 (Standard: 10) · 3 (Hard/Scenario: 7)
*/
window.ISC2QuestionsD3 = [
  {
    id: 'd3-q1', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'An internal portal requires employees to enter their username, a 16-character complex password, and the answer to a secret personal security question before logging in. How many authentication factors does this login process use?',
    options: ['One', 'Two', 'Three', 'Four'],
    answer: 0,
    explanation: 'Classic ISC2 trap! A password ("something you know") and a secret security question ("something you know") belong to the SAME factor category (Knowledge). True MFA requires at least two DIFFERENT categories (Know, Have, Are).'
  },
  {
    id: 'd3-q2', domain: 'd3', difficulty: 2, type: 'match',
    prompt: 'Match each access control scenario (1–4) to the correct Access Control Model.',
    choices: ['DAC', 'MAC', 'RBAC', 'ABAC'],
    pairs: [
      { item: 'A document owner grants read/write permission on a shared folder to two teammates', answer: 'DAC' },
      { item: 'A government system blocks a "Secret" user from opening a "Top Secret" file', answer: 'MAC' },
      { item: 'Every newly hired payroll clerk auto-inherits permissions of the "Payroll" job group', answer: 'RBAC' },
      { item: 'Cloud access is allowed only for Finance staff on managed laptops from 08:00–18:00', answer: 'ABAC' }
    ],
    explanation: 'DAC = resource owner decides. MAC = central authority & clearance labels. RBAC = job role/title. ABAC = dynamic context attributes (role + device + time + location).'
  },
  {
    id: 'd3-q3', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'A corporate treasury department requires one clerk to enter wire payment details and a separate manager to review and release the funds. Which security principle does this process BEST enforce?',
    options: [
      'Principle of Least Privilege',
      'Defense-in-Depth',
      'Separation of Duties',
      'Mandatory Access Control'
    ],
    answer: 2,
    explanation: 'Splitting a sensitive transaction across two individuals so no single person can commit fraud or release unauthorized funds is Separation of Duties (SoD).'
  },
  {
    id: 'd3-q4', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'During a quarterly access review, an IAM analyst discovers that four employees who resigned five months ago still have active VPN and cloud email accounts. Which phase of the identity lifecycle failed?',
    options: ['Provisioning', 'Deprovisioning', 'Authentication', 'Federation'],
    answer: 1,
    explanation: 'Failing to promptly revoke accounts and credentials when employees resign or are terminated is a failure in Deprovisioning (offboarding), creating dangerous orphaned accounts.'
  },
  {
    id: 'd3-q5', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'A company wants a PREVENTIVE physical control to stop unauthorized visitors from following authorized employees into a restricted data center without swiping their own badge (tailgating). Which control is MOST effective?',
    options: [
      'Posting "Authorized Personnel Only" signs on the door',
      'Installing CCTV cameras above the entrance hallway',
      'Installing an access control vestibule (mantrap) requiring badge authentication on both doors',
      'Adding bright motion-activated exterior lighting'
    ],
    answer: 2,
    explanation: 'An access control vestibule (mantrap) with interlocked doors physically enforces single-person entry (Preventive). Signs and lighting are Deterrent; CCTV is Detective.'
  },
  {
    id: 'd3-q6', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'A developer deploys an automated AI agent to read and summarize incoming customer support tickets. To avoid permission errors during setup, the developer assigns the agent full database administrator (root) credentials. Which IAM principle is MOST directly violated?',
    options: [
      'Non-repudiation',
      'Principle of Least Privilege',
      'Single Sign-On (SSO)',
      'Job Rotation'
    ],
    answer: 1,
    explanation: 'Granting full root/admin privileges to an agent that only needs read-only access to tickets directly violates the Principle of Least Privilege—dramatically increasing blast radius if compromised.'
  },
  {
    id: 'd3-q7', domain: 'd3', difficulty: 2, type: 'multi',
    prompt: 'Which TWO login combinations represent TRUE Multi-Factor Authentication (MFA)? (Choose TWO.)',
    options: [
      'Username + Password + 4-digit PIN',
      'Password + Hardware security key (FIDO2/YubiKey)',
      'Smart card badge + Fingerprint scan',
      'Passphrase + Answer to mother\'s maiden name',
      'Two separate passwords on two web portals'
    ],
    answer: [1, 2],
    explanation: 'Password (Know) + Hardware key (Have) = 2 different factors. Smart card (Have) + Fingerprint (Are) = 2 different factors. All other choices combine two "Something You Know" items.'
  },
  {
    id: 'd3-q8', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'An authorized employee politely holds open a badge-locked side door for a stranger carrying coffee boxes who says they left their badge inside. What is this physical security incident called?',
    options: ['Piggybacking', 'Degaussing', 'Shoulder surfing', 'VLAN hopping'],
    answer: 0,
    explanation: 'Piggybacking happens when an authorized person KNOWINGLY lets someone follow them inside without authenticating. Tailgating happens WITHOUT the authorized person\'s knowledge/consent.'
  },
  {
    id: 'd3-q9', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'A hospital nurse has valid access to the electronic medical records system, yet hospital policy forbids opening the medical chart of a celebrity patient who is NOT assigned to that nurse\'s ward. Which principle is enforced here?',
    options: ['Need-to-Know', 'Single Sign-On', 'Availability', 'Risk transference'],
    answer: 0,
    explanation: 'Need-to-Know ensures that even with valid clearance/role access, a user only accesses the specific records required for their assigned duties.'
  },
  {
    id: 'd3-q10', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'Over three years, an employee transfers from Marketing to Sales to Finance. Each time, IT adds the new department\'s permissions without removing the old ones. What IAM problem has occurred?',
    options: ['Privilege creep', 'Biometric spoofing', 'Identity federation', 'Password spraying'],
    answer: 0,
    explanation: 'Privilege creep (permission creep) accumulates excess unnecessary rights across role changes. Periodic access reviews and automated deprovisioning prevent it.'
  },
  {
    id: 'd3-q11', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'A biometric iris scanner authenticates users based on which factor category?',
    options: ['Something you know', 'Something you have', 'Something you are', 'Somewhere you are'],
    answer: 2,
    explanation: 'Physical biological traits (fingerprint, iris, retina, facial geometry) are Inherence factors ("Something You Are").'
  },
  {
    id: 'd3-q12', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'A company adopts Single Sign-On (SSO) using SAML so staff log in once each morning to reach 15 SaaS apps. What is the PRIMARY security risk introduced if SSO is deployed WITHOUT strong MFA?',
    options: [
      'A single compromised password gives an attacker immediate access to all 15 connected applications',
      'Users can no longer change their passwords',
      'Network switches stop forwarding Layer 2 frames',
      'Backups automatically become unencrypted'
    ],
    answer: 0,
    explanation: 'SSO improves usability and simplifies offboarding, but creates a high-value single point of compromise—making strong MFA essential!'
  },
  {
    id: 'd3-q13', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'An organization rotates its finance auditors between different business units every 12 months. What is the PRIMARY security benefit of this control?',
    options: [
      'Reduces risk of undetected long-term fraud or collusion while preventing single points of failure',
      'Eliminates the need for password policies',
      'Replaces encryption at rest',
      'Prevents DDoS attacks against corporate DNS'
    ],
    answer: 0,
    explanation: 'Job rotation helps uncover hidden fraud, discourages collusion, and cross-trains staff so the organization isn\'t overly dependent on one individual.'
  },
  {
    id: 'd3-q14', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'Which physical control is specifically installed outside a building\'s main lobby entrance to stop vehicles from crashing into the facility?',
    options: ['Bollards', 'Turnstiles', 'Badge readers', 'Cable locks'],
    answer: 0,
    explanation: 'Bollards (and concrete planters) are heavy-duty physical barriers preventing vehicle-ramming attacks.'
  },
  {
    id: 'd3-q15', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'To stop automated brute-force guessing attacks against a web login portal, an admin configures accounts to lock temporarily after 5 failed password attempts within 10 minutes. What is this control called?',
    options: ['Account lockout policy', 'Federation', 'Job rotation', 'Steganography'],
    answer: 0,
    explanation: 'Account lockout limits consecutive failed login attempts to frustrate brute-force/online guessing attacks (balance thresholds carefully to avoid self-DoS lockouts).'
  },
  {
    id: 'd3-q16', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'An attacker buys a leaked list of 10 million email/password pairs from another website breach and runs a script testing them against a bank\'s login page. What attack is this, and what is the MOST effective defense?',
    options: [
      'Credential stuffing; enforce MFA',
      'Tailgating; install bollards',
      'Data poisoning; run degaussing',
      'Watering hole; use HTTP instead of HTTPS'
    ],
    answer: 0,
    explanation: 'Credential stuffing exploits password reuse using leaked credentials from unrelated breaches. Enforcing MFA blocks attackers even when they hold valid passwords.'
  },
  {
    id: 'd3-q17', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'An employee who has just been notified of immediate involuntary termination still has a company laptop and active cloud admin access. What is the BEST sequence of IAM actions coordinated with HR?',
    options: [
      'Wait until the monthly access review to deactivate the accounts',
      'Immediately disable/revoke logical accounts, SSO/VPN tokens, API keys, and physical badge access during the exit meeting',
      'Email the employee asking them to delete their own admin account next week',
      'Switch their account from RBAC to DAC so they can remove coworkers'
    ],
    answer: 1,
    explanation: 'For involuntary terminations, coordinate closely with HR so logical sessions, SSO/VPN tokens, physical badges, and privileged keys are revoked IMMEDIATELY to prevent retaliatory insider damage.'
  },
  {
    id: 'd3-q18', domain: 'd3', difficulty: 1, type: 'single',
    prompt: 'What is the main advantage of Role-Based Access Control (RBAC) over assigning permissions individually to each employee?',
    options: [
      'Reduces administrative overhead and enforces consistent permissions across job functions',
      'Eliminates the need for authentication completely',
      'Allows every employee to share one password',
      'Automatically encrypts removable USB drives'
    ],
    answer: 0,
    explanation: 'RBAC maps permissions to job roles (e.g., Accountant, Help Desk), making onboarding, role transfers, and audits far easier and less error-prone than individual ACLs.'
  },
  {
    id: 'd3-q19', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'Which physical environmental control inside a server room extinguishes electrical fires WITHOUT soaking and destroying server electronics with water?',
    options: [
      'Clean-agent gas fire suppression (e.g., FM-200 / Novec 1230)',
      'Standard garden hose',
      'Motion-activated hallway lighting',
      'Paper visitor sign-in log'
    ],
    answer: 0,
    explanation: 'Clean-agent fire suppression systems (like FM-200 / Novec 1230) safely extinguish server-room fires without conductive water damage—while ensuring personnel evacuate safely.'
  },
  {
    id: 'd3-q20', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'A company shares a single generic "admin" login among five IT engineers so they can all troubleshoot servers quickly. What security principle is MOST directly compromised?',
    options: ['Individual accountability and Non-repudiation', 'Availability', 'Physical deterrence', 'Elasticity'],
    answer: 0,
    explanation: 'Shared accounts destroy individual accountability (Accounting/Auditing) because logs cannot prove WHICH engineer performed an action or made a destructive mistake. Use unique named accounts + PAM/sudo!'
  },
  {
    id: 'd3-q21', domain: 'd3', difficulty: 2, type: 'match',
    prompt: 'Match each Authentication Factor category to its corresponding real-world example.',
    choices: ['Something You Know', 'Something You Have', 'Something You Are', 'Somewhere You Are'],
    pairs: [
      { item: 'A 16-character passphrase memorized by the user', answer: 'Something You Know' },
      { item: 'A hardware FIDO2 USB security key carried on a keychain', answer: 'Something You Have' },
      { item: 'A fingerprint scan verified on a smartphone sensor', answer: 'Something You Are' },
      { item: 'Geofencing check confirming login originates from the corporate office IP', answer: 'Somewhere You Are' }
    ],
    explanation: 'Know = password/PIN. Have = hardware token/smart card/phone OTP. Are = biometrics. Somewhere = physical/network location.'
  },
  {
    id: 'd3-q22', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'An ML engineering team stores proprietary training datasets and model weights in a cloud object bucket. Who should be granted WRITE permission to overwrite those model weights?',
    options: [
      'Every employee in the company so innovation is faster',
      'Only a tightly controlled, MFA-protected CI/CD service role and authorized ML engineers under Least Privilege',
      'Any anonymous internet user',
      'The customer support chatbot'
    ],
    answer: 1,
    explanation: 'AI models and training repositories are high-value assets; unrestricted write access invites data poisoning and model tampering. Restrict write permissions strictly via Least Privilege, MFA, and logging.'
  },
  {
    id: 'd3-q23', domain: 'd3', difficulty: 2, type: 'single',
    prompt: 'Which concept separates two types of identities in an enterprise by requiring IT administrators to use a normal unprivileged account for email/browsing and a separate privileged account ONLY for server admin tasks?',
    options: ['Privileged Access Management / Separate Admin Accounts', 'Discretionary sharing', 'Piggybacking', 'Data classification'],
    answer: 0,
    explanation: 'Separating daily user accounts from privileged admin accounts prevents phishing emails or malicious web pages opened during routine browsing from instantly executing with Domain Admin rights.'
  },
  {
    id: 'd3-q24', domain: 'd3', difficulty: 3, type: 'multi',
    prompt: 'Which TWO statements about Identity Federation (e.g., SAML 2.0 / OIDC) are TRUE? (Choose TWO.)',
    options: [
      'It enables users from one trusted organization/IdP to access applications in another without creating duplicate passwords',
      'It removes the need for encryption (TLS) on login pages',
      'Trust is established between an Identity Provider (IdP) and a Service Provider (SP)',
      'It forces users to carry five different smart cards to log in',
      'It disables audit logging across cloud applications'
    ],
    answer: [0, 2],
    explanation: 'Federation links an Identity Provider (IdP) and Service Provider (SP) via cryptographic assertions/tokens, eliminating redundant password stores across partner or cloud apps.'
  },
  {
    id: 'd3-q25', domain: 'd3', difficulty: 3, type: 'single',
    prompt: 'During a physical walkthrough of a branch office, an auditor notices the server closet door is propped open with a doorstop "because the room gets too hot." Which TWO risks are MOST immediately created?',
    options: [
      'Unauthorized physical access AND failed environmental/HVAC cooling control',
      'BGP hijacking AND DNS poisoning',
      'Symmetric key exhaustion AND phishing',
      'None, because open doors increase air circulation securely'
    ],
    answer: 0,
    explanation: 'Propping open a locked server closet completely bypasses physical access controls (locks/badges/mantraps) AND signals an underlying HVAC/cooling deficiency that threatens Availability.'
  }
];
