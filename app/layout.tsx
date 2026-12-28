import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE_CONFIG } from "@/lib/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const seoTitle = "Kanagavel Muthusamy | Cybersecurity Analyst | kanagavel_sec";
const seoDescription =
  "Explore Kanagavel Muthusamy's Cybersecurity Analyst portfolio featuring VAPT, web application security, vulnerability assessment, bug hunting, security research, and digital forensics.";

const configuredSiteUrl = PROFILE_CONFIG.siteUrl;
const metadataBase = configuredSiteUrl ? new URL(configuredSiteUrl) : undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: seoTitle,
  description: seoDescription,
  keywords: [
    "Kanagavel Muthusamy",
    "kanagavel_sec",
    "Cybersecurity Analyst",
    "SOC Analyst",
    "Web Application Penetration Testing",
    "VAPT",
    "Vulnerability Assessment",
    "Bug Bounty Hunter",
    "Security Researcher",
    "Digital Forensics",
    "OWASP Top 10",
    "Burp Suite",
    "Nmap",
  ],
  authors: [{ name: PROFILE_CONFIG.fullName }],
  creator: PROFILE_CONFIG.brand,
  ...(configuredSiteUrl
    ? {
        alternates: {
          canonical: configuredSiteUrl,
        },
      }
    : {}),
  openGraph: {
    type: "website",
    title: seoTitle,
    description: seoDescription,
    siteName: PROFILE_CONFIG.brand,
    locale: "en_US",
    ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#06111F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    PROFILE_CONFIG.contact.linkedin,
    ...(PROFILE_CONFIG.contact.github ? [PROFILE_CONFIG.contact.github] : []),
  ];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE_CONFIG.fullName,
    alternateName: PROFILE_CONFIG.brand,
    jobTitle: PROFILE_CONFIG.title,
    description: seoDescription,
    email: PROFILE_CONFIG.contact.email,
    telephone: PROFILE_CONFIG.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Erode",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    ...(configuredSiteUrl ? { url: configuredSiteUrl } : {}),
    sameAs,
    knowsAbout: [
      "Web Application Security",
      "Vulnerability Assessment and Penetration Testing",
      "Bug Hunting",
      "Security Research",
      "Digital Forensics",
      "API Security",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#06111F] text-[#F0F9FF] antialiased selection:bg-[#38BDF8]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
