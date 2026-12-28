export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  /**
   * Configure actual repository or live demo URLs when available.
   * Empty strings render an honest pending/controlled-lab state instead of fake links.
   */
  githubUrl: string;
  liveDemoUrl: string;
  architectureLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "vulnerability-scanner-pro",
    number: "01",
    title: "Vulnerability Scanner Pro",
    category: "Security Platform",
    description:
      "A modular vulnerability scanning platform designed to organize scan workflows and generate structured security assessment reports.",
    highlights: [
      "Modular Nmap scan orchestration via Python & Flask",
      "MongoDB storage for scan targets and structured findings",
      "Consistent assessment report generation workflow",
    ],
    technologies: ["Python", "Flask", "MongoDB", "Nmap"],
    githubUrl: "",
    liveDemoUrl: "",
    architectureLabel: "FLASK · NMAP · MONGODB",
  },
  {
    id: "web-app-security-lab",
    number: "02",
    title: "Web Application Security Lab",
    category: "VAPT Environment",
    description:
      "A controlled environment for performing web application security testing and vulnerability validation.",
    highlights: [
      "Hands-on manual request interception and tampering",
      "Validation workflows for OWASP vulnerability classes",
      "Isolated local environment for repeatable security analysis",
    ],
    technologies: ["Burp Suite", "OWASP ZAP", "DVWA"],
    githubUrl: "",
    liveDemoUrl: "",
    architectureLabel: "BURP · ZAP · CONTROLLED LAB",
  },
  {
    id: "digital-forensics-lab",
    number: "03",
    title: "Digital Forensics Lab",
    category: "DFIR Investigation",
    description:
      "A forensic analysis project focused on evidence acquisition, disk examination, and investigation documentation.",
    highlights: [
      "Sector-level image acquisition and verification with FTK Imager",
      "File system, deleted artifact & timeline inspection in Autopsy",
      "Structured chain-of-custody and investigation reporting",
    ],
    technologies: ["Autopsy", "FTK Imager"],
    githubUrl: "",
    liveDemoUrl: "",
    architectureLabel: "AUTOPSY · FTK IMAGER",
  },
];
