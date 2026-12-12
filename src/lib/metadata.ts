import type { Metadata } from "next";
import { site } from "@/config/site";

const noIndexRobots = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
} as const;

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(path, site.url).toString();
  const fullTitle =
    title === site.name ? site.name : `${title} | ${site.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    robots: noIndexRobots,
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
