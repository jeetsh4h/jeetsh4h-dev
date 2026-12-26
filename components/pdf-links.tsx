import { IconDownload, IconExternalLink } from "@tabler/icons-react";
import { buttonVariants } from "./ui/button-variants";

export default function PdfLinks({
  href,
  title,
  filename,
  compact = false,
}: {
  href: string;
  title: string;
  filename?: string;
  compact?: boolean;
}) {
  const style = buttonVariants({
    variant: "outline",
    size: compact ? "icon-lg" : "default",
  });
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={style}
        aria-label={`View PDF for ${title} (new tab)`}
      >
        {!compact && "View PDF"}
        <IconExternalLink aria-hidden="true" />
      </a>
      <a
        href={href}
        download={filename ?? true}
        className={style}
        aria-label={`Download ${title} PDF`}
      >
        {!compact && "Download"}
        <IconDownload aria-hidden="true" />
      </a>
    </div>
  );
}
