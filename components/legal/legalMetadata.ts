import type { Metadata } from "next";

type LegalMetadata = {
  title: string;
  description: string;
  path: string;
  lang?: "tr" | "en";
  /** The two addresses of a page that exists in both languages. */
  languages?: { tr: string; en: string };
};

/** Each legal page has its own description and address, so that it doesn't inherit the home page's. */
export function legalMetadata({ title, description, path, lang = "tr", languages }: LegalMetadata): Metadata {
  const fullTitle = `${title} — Drive Party`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Drive Party",
      type: "website",
      locale: lang === "en" ? "en_US" : "tr_TR",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Drive Party" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}
