import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://librecv.crine.in"),
  title: {
    default: "LibreCV — Open Source AI CV Builder",
    template: "%s | LibreCV",
  },
  description: "Create professional, recruiter-ready resumes with intuitive visual controls and absolute data privacy. 100% free, open-source, and parser-compatible.",
  applicationName: "LibreCV",
  authors: [{ name: "LibreCV Contributors", url: "https://github.com/crine-in/librecv" }],
  generator: "Next.js",
  keywords: [
    "resume builder",
    "open source cv builder",
    "ATS compliant resume templates",
    "privacy-first resume creator",
    "professional CV maker",
    "interactive online CV",
    "agronomist CV",
    "developer resume",
    "healthcare CV",
    "markdown resume"
  ],
  referrer: "origin-when-cross-origin",
  creator: "LibreCV team",
  publisher: "LibreCV team",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    apple: [
      { url: "/logo.svg", type: "image/svg+xml" }
    ],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "LibreCV — Open Source AI CV Builder",
    description: "Create professional, recruiter-ready resumes with intuitive visual controls and absolute data privacy. 100% free, open-source, and parser-compatible.",
    url: "https://librecv.crine.in",
    siteName: "LibreCV",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "LibreCV Open Source AI CV Builder",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LibreCV — Open Source AI CV Builder",
    description: "Create professional, recruiter-ready resumes with intuitive visual controls and absolute data privacy. 100% free, open-source, and parser-compatible.",
    creator: "@librecv",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
