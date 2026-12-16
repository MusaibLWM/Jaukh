import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const pageTitle = `${title} | JOUKH`;

  return {
    title,
    description,
    alternates: {
      canonical: new URL(path.replace(/^\//, "") + "/", siteUrl).href,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: new URL(path.replace(/^\//, "") + "/", siteUrl).href,
      siteName: "JOUKH",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: new URL("images/hero.webp", siteUrl).href,
          alt: "JOUKH Indian Restaurant",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [new URL("images/hero.webp", siteUrl).href],
    },
  };
}
