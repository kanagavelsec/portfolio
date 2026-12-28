# kanagavel_sec — Cybersecurity Analyst Portfolio

Personal cybersecurity portfolio and research headquarters for **Kanagavel Muthusamy** (`kanagavel_sec`), a **Cybersecurity Analyst** specializing in Web Application Security, Vulnerability Assessment and Penetration Testing (VAPT), Security Research, and Digital Forensics.

## Overview

- **Identity:** Kanagavel Muthusamy — Cybersecurity Analyst (`kanagavel_sec`)
- **Location:** Erode, Tamil Nadu, India
- **Focus Areas:** Web Application Security, OWASP Top 10, VAPT, API Security, Bug Hunting, Digital Forensics (`Autopsy`, `FTK Imager`)
- **Links:** [LinkedIn](https://www.linkedin.com/in/kanagavelsec) · [GitHub](https://github.com/kanagavelsec) · `kanagavelsec@gmail.com`

## Key Features

- **Interactive 3D Cyber Visualization:** Code-split Three.js / React Three Fiber globe with SVG fallback and mouse parallax.
- **Attack Surface Map:** Interactive 8-node web application trust-boundary topology (`Authentication`, `Authorization`, `API Endpoints`, `Database`, `User Input`, `File Upload`, `Session Management`, `Configuration`).
- **Interactive Terminal (`visitor@kanagavel_sec:~$`):** Safe frontend command-line simulation supporting `help`, `whoami`, `skills`, `experience`, `projects`, `research`, `tools`, `forensics`, `certifications`, `contact`, `social`, and `clear` with Tab autocomplete and command history.
- **Digital Forensics Workstation:** Interactive inspection console modeling evidence acquisition, disk imaging, file system analysis, timeline correlation, and metadata hashing.
- **Security Research & Projects:** Structured OWASP/API research categories with responsible disclosure statement, plus featured security projects (`Vulnerability Scanner Pro`, `Web Application Security Lab`, `Digital Forensics Lab`).
- **ATS-Friendly Resume & Contact API:** Downloadable vector PDF resume (`/resume.pdf`) and validated server-side contact route (`/api/contact`) supporting Resend or SMTP.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger
- **3D & Icons:** Three.js, React Three Fiber, Drei, Lucide React
- **Email Delivery:** Resend API / Nodemailer (configured via server-side environment variables)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

### Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Configuration

Update profile data, projects, and environment settings without rewriting components:

- Profile & experience data: `lib/profile.ts`
- Featured projects: `lib/projects.ts`
- Environment variables: `.env.example`
