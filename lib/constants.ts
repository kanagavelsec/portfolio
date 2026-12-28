export const THEME_COLORS = {
  background: "#06111F",
  secondaryBackground: "#091A2B",
  cardBackground: "#0C2033",
  primarySkyBlue: "#38BDF8",
  lightSkyBlue: "#7DD3FC",
  electricBlue: "#0EA5E9",
  cyan: "#22D3EE",
  white: "#F0F9FF",
  mutedText: "#94A3B8",
  glassBorder: "rgba(125,211,252,0.16)",
  glassBackground: "rgba(255,255,255,0.045)",
  glow: "rgba(56,189,248,0.25)",
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "research", label: "Research", href: "#research" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "forensics", label: "Forensics", href: "#forensics" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "research", label: "Research", href: "#research" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_ORBIT_LABELS = [
  "BURP SUITE",
  "NMAP",
  "PYTHON",
  "LINUX",
  "OWASP",
  "VAPT",
  "SECURITY RESEARCH",
] as const;

export const TERMINAL_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "experience",
  "projects",
  "research",
  "tools",
  "forensics",
  "certifications",
  "contact",
  "social",
  "clear",
] as const;

export type TerminalCommand = (typeof TERMINAL_COMMANDS)[number];
