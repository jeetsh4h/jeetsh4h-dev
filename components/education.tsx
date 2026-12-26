import { EDUCATION } from "@/lib/content/education";

import Text from "./text";
import {
  formatPeriod,
  sectionMetaClassName,
  sectionRowClassName,
} from "./ui/section";

import { cn } from "@/lib/utils";

function DegreeName({ degree }: { degree: string }) {
  return degree.split(" · ").map((part, index) => (
    <span
      key={`${part}-${index}`}
      className="block text-balance"
    >
      {part}
    </span>
  ));
}

function DetailList({ details }: { details: string[] }) {
  if (details.length === 0) {
    return null;
  }

  return (
    <ul className="mt-3 max-w-[72ch] list-outside list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-foreground marker:text-muted-foreground">
      {details.map((detail) => (
        <li key={detail}>
          <Text>{detail}</Text>
        </li>
      ))}
    </ul>
  );
}

export default function Education() {
  return (
    <ol className="space-y-10">
      {EDUCATION.map((edu) => (
        <li
          key={`${edu.institution}-${edu.period}`}
          className={sectionRowClassName}
        >
          <div className="min-w-0">
            <h3 className="text-base font-bold leading-snug text-primary-readable sm:text-lg">
              {edu.institution}
            </h3>
            <p className="text-sm leading-6 text-foreground">
              <DegreeName degree={edu.degree} />
            </p>
            <p className="text-xs leading-6 text-muted-foreground">
              {edu.location}
            </p>
            <DetailList details={edu.details} />
          </div>
          <p className={cn(sectionMetaClassName, "lg:pt-1")}>
            {formatPeriod(edu.period)}
          </p>
        </li>
      ))}
    </ol>
  );
}
