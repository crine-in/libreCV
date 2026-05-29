import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import LandingClient from "./LandingClient";
import Footer from "../components/landing/Footer";

export const metadata: Metadata = {
  title: "LibreCV — Open Source, ATS-Friendly AI Resume Builder",
  description: "Create professional, recruiter-ready resumes with intuitive visual controls. Fully secure, parser-compatible, and tailored for every industry.",
  keywords: [
    "resume builder",
    "open source cv builder",
    "ATS compliant resume templates",
    "privacy-first resume creator",
    "professional CV maker",
    "interactive online CV",
    "agronomist CV",
    "developer resume",
    "healthcare CV"
  ],
  openGraph: {
    title: "LibreCV — Open Source, ATS-Friendly AI Resume Builder",
    description: "Build recruiter-ready resumes with pixel-perfect printing and absolute data privacy. 100% free and open-source.",
    url: "https://librecv.vercel.app",
    siteName: "LibreCV",
    locale: "en_US",
    type: "website"
  }
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "LibreCV",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "An open-source, ATS-friendly, interactive resume and CV builder designed for all industries, featuring high-fidelity professional print templates.",
    "softwareVersion": "0.1.0",
    "license": "https://github.com/hul0/librecv/blob/main/LICENSE"
  };

  return (
    <>
      {/* Structured SEO Data for Google Search Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Root Layout Rendering */}
      <Navbar />
      <LandingClient />
      <Footer />
    </>
  );
}
