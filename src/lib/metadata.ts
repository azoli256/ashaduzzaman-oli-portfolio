import type { Metadata } from "next";
import { profile, siteUrl } from "@/data/profile";

export const siteTitle = `${profile.name} | Digital Project Manager & Web Developer`;
export const siteDescription =
  "Ashaduzzaman Oli is a Digital Project Manager and web developer in Dhaka with 11+ years of experience. 400+ projects managed, 2,300+ built. See selected work.";

export function buildMetadata({
  title,
  description = siteDescription,
  path = "/",
}: { title?: string; description?: string; path?: string } = {}): Metadata {
  const full = title ? `${title} | ${profile.name}` : siteTitle;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${siteUrl}${path === "/" ? "/" : path}`,
      title: full,
      description,
      siteName: profile.name,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${profile.name}, Digital Project Manager and Web Developer` }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  image: `${siteUrl}/images/oli.webp`,
  description: siteDescription,
  worksFor: { "@type": "Organization", name: "SEOPage1" },
  sameAs: [profile.linkedin, profile.fiverr],
  knowsAbout: [
    "Project Management",
    "Web Development",
    "Technical Consulting",
    "Website Migration",
    "WordPress",
    "Shopify",
    "WooCommerce",
    "Webflow",
    "Wix",
    "PHP",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: profile.name,
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en",
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
});

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/about`,
  name: `${profile.name}: Professional Profile`,
  inLanguage: "en",
  mainEntity: { "@type": "Person", name: profile.name, jobTitle: profile.title, url: siteUrl },
};
