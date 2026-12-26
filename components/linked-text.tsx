import Link from "next/link";

import type { LinkItem } from "@/lib/content/types";
import Text from "./text";

type LinkedTextProps = {
  text: string;
  links?: LinkItem[];
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function LinkedText({ text, links }: LinkedTextProps) {
  if (!links?.length) {
    return <Text>{text}</Text>;
  }

  const linkMap = new Map(links.map((link) => [link.label, link]));
  const pattern = new RegExp(
    `(${links.map((link) => escapeRegExp(link.label)).join("|")})`,
    "g",
  );

  const segments = text.split(pattern);

  return segments.map((segment, index) => {
    const match = linkMap.get(segment);

    if (!match) {
      return <Text key={`${segment}-${index}`}>{segment}</Text>;
    }

    return (
      <Link
        key={`${match.label}-${index}`}
        href={match.href}
        target={match.href.startsWith("https://") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="text-primary-readable underline decoration-primary-readable/30 hover:decoration-primary-readable"
      >
        {match.label}
      </Link>
    );
  });
}
