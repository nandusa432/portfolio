import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

const ogImage = `${SITE.url}/og.svg`;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Full Stack Engineer",
    "React Developer",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Prompt Engineer",
    "Trivandrum",
    "Nandu Darshan",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE.url,
  },
  manifest: "/manifest.webmanifest",
};

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    jobTitle: "Full Stack Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Trivandrum",
      addressCountry: "IN",
    },
    sameAs: [SITE.github, SITE.linkedin],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    author: { "@type": "Person", name: SITE.name },
  };
}
