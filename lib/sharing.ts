import type { Metadata } from "next";
import { ABOUT } from "@/lib/content/about";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * What shows up when a link is shared. A page's openGraph replaces the layout's
 * instead of adding to it, so each page needs the whole thing.
 */
export function sharing(page: OpenGraph): OpenGraph {
  return {
    siteName: ABOUT.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "A taxi crossing one bridge from rainy Mumbai to snowy New York",
      },
    ],
    ...page,
  };
}
