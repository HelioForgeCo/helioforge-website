import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_PK",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.origin}/#organization`,
  name: site.legalName,
  alternateName: site.name,
  url: site.origin,
  logo: absoluteUrl("/brand/helioforge-mark.svg"),
  email: site.email,
  areaServed: { "@type": "Country", name: "Pakistan" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: site.email,
    ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
    availableLanguage: ["English", "Urdu"],
  },
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Helioforge Commerce",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Ecommerce platform",
  operatingSystem: "Web",
  url: site.origin,
  description: site.description,
  inLanguage: ["en", "ur"],
  publisher: { "@id": `${site.origin}/#organization` },
  offers: {
    "@type": "Offer",
    name: "Launch",
    price: "0",
    priceCurrency: "PKR",
    description:
      "Free to launch with no setup or monthly fees. A 5% commission applies only to delivered and paid merchandise, excluding shipping and tax.",
    url: absoluteUrl("/pricing"),
    availability: "https://schema.org/InStock",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  name: site.name,
  url: site.origin,
  inLanguage: "en-PK",
  publisher: { "@id": `${site.origin}/#organization` },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
