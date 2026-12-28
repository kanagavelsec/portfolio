export type ResearchStatus = "Research" | "Validated" | "Reported" | "Resolved";

export type SkillLevel = "Intermediate";

export interface ProfileStat {
  id: string;
  label: string;
  value: string;
  note: string;
  isConfigurable?: boolean;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  location: string;
  period: string;
  type: "Full-Time Role" | "Internship" | "Practical Training";
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "sky" | "cyan" | "electric" | "light";
  iconName:
    | "ShieldAlert"
    | "Radar"
    | "Crosshair"
    | "Code2"
    | "Terminal"
    | "HardDriveSearch"
    | "Wrench";
  skills: string[];
  focusNote: string;
}

export interface AttackSurfaceNode {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  description: string;
  testingAreas: string[];
  riskFocus: string;
  angleDeg: number;
}

export interface ResearchItem {
  id: string;
  category: string;
  code: string;
  explanation: string;
  methodology: string;
  impact: string;
  status: ResearchStatus;
}

export interface LearningItem {
  id: string;
  topic: string;
  level: SkillLevel;
  track: string;
}

export interface ForensicCapability {
  id: string;
  title: string;
  artifactType: string;
  description: string;
  workflowStep: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  status: "Verified" | "In Preparation";
  credentialId?: string;
}

/**
 * Editable profile configuration.
 * Update configurable fields (GitHub URL, dates, certifications, stats, siteUrl)
 * once confirmed without modifying component code.
 */
export const PROFILE_CONFIG = {
  brand: "kanagavel_sec",
  logoText: "< kanagavel_sec />",
  fullName: "Kanagavel Muthusamy",
  firstName: "KANAGAVEL",
  lastName: "MUTHUSAMY",
  title: "Cybersecurity Analyst",
  taglines: {
    brand: "Think Deep. Hack Smart. Secure Everything.",
    hero: "Breaking assumptions. Understanding systems. Building security.",
  },
  roles: [
    "Cybersecurity Analyst",
    "Web Application Penetration Tester",
    "VAPT Specialist",
    "Security Researcher",
    "Bug Bounty Hunter",
    "Digital Forensics Practitioner",
  ],
  heroDescription:
    "I am a Cybersecurity Analyst and security researcher focused on discovering vulnerabilities, analyzing attack surfaces, and strengthening web application security. My work centers on vulnerability assessment, penetration testing, digital forensics, and disciplined security analysis.",
  aboutHeading:
    "Security is not just about finding vulnerabilities. It's about understanding how systems work.",
  aboutBio: [
    "My approach to cybersecurity is grounded in analytical precision: before testing a control or evaluating an attack path, I examine how the underlying protocol, application logic, and infrastructure actually behave.",
    "Through practical hands-on experience across web application security, vulnerability assessment and penetration testing (VAPT), bug hunting, and digital forensics, I continuously strengthen both offensive testing methodology and defensive clarity.",
  ],
  aboutHighlights: [
    "Practical cybersecurity analysis",
    "Web application security",
    "Vulnerability assessment & penetration testing (VAPT)",
    "Security research & responsible disclosure mindset",
    "Bug hunting & attack surface mapping",
    "Digital forensics & evidence analysis",
    "Structured security reporting & documentation",
    "Continuous technical improvement",
  ],
  location: "Erode, Tamil Nadu, India",
  contact: {
    phone: "+91 9361885889",
    phoneHref: "tel:+919361885889",
    email: "kanagavelsec@gmail.com",
    emailHref: "mailto:kanagavelsec@gmail.com",
    linkedin: "https://www.linkedin.com/in/kanagavelsec",
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ||
      "https://github.com/kanagavelsec",
  },
  // Set NEXT_PUBLIC_SITE_URL in production to your real deployed domain.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "",
  resumePath: "/resume.pdf",
} as const;

export const ABOUT_STATS: ProfileStat[] = [
  {
    id: "experience-track",
    label: "Active Roles",
    value: "02",
    note: "Analyst & Intern tracks (dates configurable)",
    isConfigurable: true,
  },
  {
    id: "security-projects",
    label: "Security Projects",
    value: "03",
    note: "Scanner, Web Lab & Forensics",
    isConfigurable: false,
  },
  {
    id: "automation-tools",
    label: "Core Tooling Stack",
    value: "18+",
    note: "Recon, VAPT, Forensics & Dev utilities",
    isConfigurable: true,
  },
  {
    id: "research-areas",
    label: "Research Domains",
    value: "08",
    note: "OWASP, API, Auth & Misconfiguration focus",
    isConfigurable: false,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "web-app-security",
    title: "Web Application Security",
    subtitle: "Attack surface analysis & manual testing",
    accent: "sky",
    iconName: "ShieldAlert",
    focusNote:
      "Understanding business logic, trust boundaries, and input handling across modern web architectures.",
    skills: [
      "OWASP Top 10",
      "SQL Injection",
      "Cross-Site Scripting",
      "IDOR",
      "CSRF",
      "Authentication Testing",
      "Authorization Testing",
      "GraphQL Security",
      "API Security",
    ],
  },
  {
    id: "recon-scanning",
    title: "Reconnaissance & Scanning",
    subtitle: "Discovery, enumeration & service profiling",
    accent: "cyan",
    iconName: "Radar",
    focusNote:
      "Mapping exposed ports, services, endpoints, and misconfigurations methodically prior to validation.",
    skills: ["Nmap", "Shodan", "Nessus", "Nikto", "OWASP ZAP"],
  },
  {
    id: "security-testing",
    title: "Security Testing",
    subtitle: "Manual VAPT & vulnerability validation",
    accent: "electric",
    iconName: "Crosshair",
    focusNote:
      "Confirming real security impact beyond automated scanner output with disciplined manual verification.",
    skills: [
      "Burp Suite",
      "Metasploit",
      "SQLmap",
      "Manual VAPT",
      "Vulnerability Validation",
    ],
  },
  {
    id: "programming-dev",
    title: "Programming & Development",
    subtitle: "Security tooling & web engineering",
    accent: "light",
    iconName: "Code2",
    focusNote:
      "Building modular scripts, custom assessment dashboards, and structured security utilities.",
    skills: ["Python", "Flask", "JavaScript", "HTML", "CSS", "MongoDB"],
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    subtitle: "Security research & daily environments",
    accent: "sky",
    iconName: "Terminal",
    focusNote:
      "Working fluently across offensive security distributions and POSIX command-line toolchains.",
    skills: ["Kali Linux", "Parrot Security OS", "Linux", "macOS"],
  },
  {
    id: "digital-forensics",
    title: "Digital Forensics",
    subtitle: "Evidence integrity & artifact inspection",
    accent: "cyan",
    iconName: "HardDriveSearch",
    focusNote:
      "Preserving digital evidence chains and examining disk images, file systems, and metadata timelines.",
    skills: [
      "Autopsy",
      "FTK Imager",
      "Evidence Acquisition",
      "File System Analysis",
      "Forensic Documentation",
    ],
  },
  {
    id: "development-tools",
    title: "Development Tools",
    subtitle: "Version control, APIs & containers",
    accent: "electric",
    iconName: "Wrench",
    focusNote:
      "Maintaining reproducible labs, structured repositories, and repeatable API inspection workflows.",
    skills: ["Git", "GitHub", "VS Code", "Docker", "Postman"],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "vetri-analyst",
    company: "Vetri Tech Solutions",
    position: "Cybersecurity Analyst",
    location: "Coimbatore, Tamil Nadu",
    period: "Current Role · Dates Configurable",
    type: "Full-Time Role",
    summary:
      "Executing structured web application security testing, vulnerability assessments, and technical security research with clear analytical documentation.",
    responsibilities: [
      "Web Application Security Testing",
      "Vulnerability Assessment",
      "Security Research",
      "Technical Documentation",
      "Security Testing Workflows",
      "Practical Security Analysis",
    ],
    tags: ["VAPT", "Web Security", "Security Analysis", "Documentation"],
  },
  {
    id: "infoziant-intern",
    company: "Infoziant IT Solutions",
    position: "Cybersecurity Intern",
    location: "Tamil Nadu, India",
    period: "Internship · Dates Configurable",
    type: "Internship",
    summary:
      "Completed hands-on cybersecurity internship focused on foundational security testing practices, vulnerability analysis concepts, and structured assessment workflows.",
    responsibilities: [
      "Hands-on exposure to core vulnerability assessment concepts",
      "Applying structured security testing methodologies",
      "Observing and documenting technical security findings",
      "Strengthening fundamentals across web and network security",
    ],
    tags: ["Internship", "Security Fundamentals", "VAPT Workflows"],
  },
  {
    id: "vetri-training",
    company: "Vetri Tech Solutions",
    position: "Cybersecurity Training & Practical Exposure",
    location: "Coimbatore, Tamil Nadu",
    period: "Practical Training · Dates Configurable",
    type: "Practical Training",
    summary:
      "Focused practical training bridging security theory with real-world web testing labs, reconnaissance techniques, and analytical problem-solving.",
    responsibilities: [
      "Controlled lab exercises on OWASP web vulnerability classes",
      "Tool-assisted reconnaissance and manual verification workflows",
      "Building foundational Python and Linux security analysis workflows",
    ],
    tags: ["Hands-on Labs", "OWASP", "Linux", "Python"],
  },
];

export const ATTACK_SURFACE_NODES: AttackSurfaceNode[] = [
  {
    id: "authentication",
    label: "Authentication",
    shortLabel: "AuthN",
    category: "Identity Boundary",
    description:
      "Review login workflows, session handling, authentication controls and common authentication weaknesses.",
    testingAreas: [
      "Credential stuffing & brute-force protections",
      "Password reset & token entropy checks",
      "MFA bypass & login flow edge cases",
    ],
    riskFocus: "Identity impersonation & account takeover prevention",
    angleDeg: -90,
  },
  {
    id: "authorization",
    label: "Authorization",
    shortLabel: "AuthZ",
    category: "Access Control",
    description:
      "Understand access control boundaries, IDOR and privilege escalation risks.",
    testingAreas: [
      "Insecure Direct Object References (IDOR)",
      "Horizontal & vertical privilege escalation",
      "Role enforcement across server endpoints",
    ],
    riskFocus: "Enforcing least-privilege boundaries per request",
    angleDeg: -45,
  },
  {
    id: "api-endpoints",
    label: "API Endpoints",
    shortLabel: "API",
    category: "Service Interface",
    description:
      "Explore API endpoints, input validation and object-level authorization.",
    testingAreas: [
      "Broken Object Level Authorization (BOLA)",
      "Mass assignment & excessive data exposure",
      "GraphQL introspection & rate-limit testing",
    ],
    riskFocus: "Securing REST & GraphQL contracts",
    angleDeg: 0,
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "DB",
    category: "Data Layer",
    description:
      "Understand data exposure, injection risks and secure data handling.",
    testingAreas: [
      "SQL & NoSQL injection vector analysis",
      "Parameterized query & ORM boundary checks",
      "Sensitive data storage & leakage review",
    ],
    riskFocus: "Data confidentiality and query integrity",
    angleDeg: 45,
  },
  {
    id: "user-input",
    label: "User Input",
    shortLabel: "Input",
    category: "Trust Boundary",
    description:
      "Inspect untrusted client input paths for injection, reflection, and unsafe parser behavior.",
    testingAreas: [
      "Reflected, stored, and DOM-based XSS",
      "CSRF & cross-origin state changes",
      "Server-side validation & context encoding",
    ],
    riskFocus: "Sanitizing and encoding all untrusted data",
    angleDeg: 90,
  },
  {
    id: "file-upload",
    label: "File Upload",
    shortLabel: "Upload",
    category: "Storage Pipeline",
    description:
      "Examine upload handlers, MIME validation, path handling, and execution isolation.",
    testingAreas: [
      "Extension & content-type spoofing checks",
      "Path traversal in filename parsing",
      "Unrestricted file execution & storage ACLs",
    ],
    riskFocus: "Isolating user-supplied binary artifacts",
    angleDeg: 135,
  },
  {
    id: "session-management",
    label: "Session Management",
    shortLabel: "Session",
    category: "State Security",
    description:
      "Analyze token lifecycle, cookie flags, session invalidation, and fixation resistance.",
    testingAreas: [
      "HttpOnly, Secure & SameSite cookie flags",
      "Session rotation upon privilege change",
      "JWT signature & expiration verification",
    ],
    riskFocus: "Protecting active user state across requests",
    angleDeg: 180,
  },
  {
    id: "configuration",
    label: "Configuration",
    shortLabel: "Config",
    category: "Infrastructure Posture",
    description:
      "Assess HTTP security headers, debug artifacts, CORS policies, and exposed administrative surfaces.",
    testingAreas: [
      "CSP, HSTS & CORS policy inspection",
      "Exposed metadata, backups & debug endpoints",
      "TLS posture & default credential hardening",
    ],
    riskFocus: "Minimizing accidental exposure across deployments",
    angleDeg: 225,
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "info-disclosure",
    category: "Information Disclosure",
    code: "RES-01",
    explanation:
      "Analyzing unintentional exposure of stack traces, internal paths, environment metadata, and verbose server responses.",
    methodology:
      "Passive response inspection, error-state probing, and header/source artifact analysis in authorized scopes.",
    impact:
      "Reveals internal architecture details that accelerate targeted follow-on exploitation.",
    status: "Research",
  },
  {
    id: "security-misconfig",
    category: "Security Misconfiguration",
    code: "RES-02",
    explanation:
      "Evaluating permissive CORS policies, missing security headers, default configurations, and overly verbose debug modes.",
    methodology:
      "Baseline configuration review across HTTP responses, application endpoints, and deployment headers.",
    impact:
      "Weakens defense-in-depth and may allow cross-origin data reads or unintended access.",
    status: "Research",
  },
  {
    id: "exposed-services",
    category: "Exposed Services",
    code: "RES-03",
    explanation:
      "Identifying externally reachable administrative consoles, unauthenticated service ports, and stale testing interfaces.",
    methodology:
      "Controlled service discovery, banner fingerprinting, and attack surface boundary verification.",
    impact:
      "Expands external entry points into internal tooling or unhardened network services.",
    status: "Research",
  },
  {
    id: "web-app-vulns",
    category: "Web Application Vulnerabilities",
    code: "RES-04",
    explanation:
      "Investigating injection classes, cross-site scripting, CSRF, and workflow logic flaws in modern web applications.",
    methodology:
      "Intercepting proxy analysis, parameter fuzzing, and state-machine verification in lab and authorized targets.",
    impact:
      "Can lead to unauthorized actions, client-side script execution, or backend data compromise.",
    status: "Research",
  },
  {
    id: "api-security",
    category: "API Security",
    code: "RES-05",
    explanation:
      "Testing REST and GraphQL endpoints for broken object-level authorization, schema leakage, and input validation gaps.",
    methodology:
      "Endpoint enumeration, role-switching replay checks, and payload boundary testing.",
    impact:
      "Exposes multi-tenant resources or undocumented backend operations.",
    status: "Research",
  },
  {
    id: "auth-issues",
    category: "Authentication Issues",
    code: "RES-06",
    explanation:
      "Reviewing credential workflows, password recovery logic, rate-limiting controls, and token validation mechanisms.",
    methodology:
      "Step-by-step login and recovery flow interception with edge-case token replay testing.",
    impact:
      "Risks account takeover or circumvention of identity verification layers.",
    status: "Research",
  },
  {
    id: "authz-issues",
    category: "Authorization Issues",
    code: "RES-07",
    explanation:
      "Assessing horizontal and vertical access control checks across multi-role user actions and resource identifiers.",
    methodology:
      "Cross-account request comparison across privileged and unprivileged user sessions.",
    impact:
      "Permits unauthorized viewing, modification, or deletion of protected records.",
    status: "Research",
  },
  {
    id: "owasp-testing",
    category: "OWASP Vulnerability Testing",
    code: "RES-08",
    explanation:
      "Applying structured OWASP Testing Guide and OWASP Top 10 checklists for repeatable, comprehensive security reviews.",
    methodology:
      "Systematic mapping of threat categories to manual validation test cases and remediation notes.",
    impact:
      "Ensures consistent coverage across common and high-impact web risk categories.",
    status: "Research",
  },
];

export const FORENSIC_CAPABILITIES: ForensicCapability[] = [
  {
    id: "evidence-acquisition",
    title: "Evidence Acquisition",
    artifactType: "RAW / E01 IMAGE",
    description:
      "Creating verifiable forensic copies while maintaining bit-level integrity using cryptographic hash validation.",
    workflowStep: "01 · Acquire & Hash",
  },
  {
    id: "disk-imaging",
    title: "Disk Imaging",
    artifactType: "SECTOR SNAPSHOT",
    description:
      "Capturing physical and logical storage images with FTK Imager for non-destructive offline examination.",
    workflowStep: "02 · Image Storage",
  },
  {
    id: "filesystem-analysis",
    title: "File System Analysis",
    artifactType: "NTFS / EXT4 / FAT",
    description:
      "Inspecting directory structures, deleted file artifacts, slack space, and allocation tables inside Autopsy.",
    workflowStep: "03 · Inspect Structure",
  },
  {
    id: "metadata-examination",
    title: "Metadata Examination",
    artifactType: "MACB / EXIF / PE",
    description:
      "Extracting timestamps, document properties, and embedded file metadata to establish artifact provenance.",
    workflowStep: "04 · Extract Metadata",
  },
  {
    id: "timeline-analysis",
    title: "Timeline Analysis",
    artifactType: "EVENT CHRONOLOGY",
    description:
      "Correlating file system timestamps and artifact activity into a coherent sequence of system events.",
    workflowStep: "05 · Correlate Events",
  },
  {
    id: "evidence-preservation",
    title: "Evidence Preservation & Documentation",
    artifactType: "CHAIN OF CUSTODY",
    description:
      "Documenting acquisition steps, hash verification, and factual findings clearly for repeatable investigation review.",
    workflowStep: "06 · Preserve & Report",
  },
];

export const LEARNING_JOURNEY: LearningItem[] = [
  {
    id: "web-app-sec",
    topic: "Web Application Security",
    level: "Intermediate",
    track: "Offensive Web Security",
  },
  {
    id: "vapt-methodology",
    topic: "Vulnerability Assessment & Penetration Testing",
    level: "Intermediate",
    track: "Security Testing",
  },
  {
    id: "api-sec",
    topic: "API Security",
    level: "Intermediate",
    track: "Application Security",
  },
  {
    id: "bug-bounty",
    topic: "Bug Bounty Methodology",
    level: "Intermediate",
    track: "Security Research",
  },
  {
    id: "digital-forensics",
    topic: "Digital Forensics",
    level: "Intermediate",
    track: "DFIR Foundations",
  },
  {
    id: "cloud-sec",
    topic: "Cloud Security Fundamentals",
    level: "Intermediate",
    track: "Infrastructure",
  },
];

/**
 * Only verified certifications should be added here.
 * Leave empty until credentials are verified and ready to publish.
 */
export const VERIFIED_CERTIFICATIONS: CertificationItem[] = [];
