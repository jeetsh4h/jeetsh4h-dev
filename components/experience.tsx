import { EXPERIENCE } from "@/lib/content/experience";
import type { ExperienceItem } from "@/lib/content/types";
import LinkedText from "./linked-text";
import { EntryTitle, FeaturedEntry } from "./ui/entry";
import {
  SectionDisclosure,
  formatPeriod,
  sectionMetaClassName,
  sectionRowClassName,
} from "./ui/section";

function JobText({ job }: { job: ExperienceItem }) {
  if (job.description.length === 0) return null;
  return (
    <div className="mt-3 max-w-[72ch] space-y-3 leading-relaxed">
      {job.description.map((item) => (
        <p key={item}>
          <LinkedText
            text={item}
            links={job.textLinks}
          />
        </p>
      ))}
    </div>
  );
}

function JobRows({ jobs }: { jobs: ExperienceItem[] }) {
  return (
    <ol className="space-y-8">
      {jobs.map((job) => (
        <li
          key={`${job.company}-${job.role}`}
          className={sectionRowClassName}
        >
          <div>
            <h3 className="text-lg font-bold leading-snug">{job.company}</h3>
            <p className="mt-1 text-balance text-sm text-subtext">{job.role}</p>
            <JobText job={job} />
          </div>
          <p className={sectionMetaClassName}>{formatPeriod(job.period)}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  const featured = EXPERIENCE.filter((job) => job.featured && !job.compact);
  const compact = EXPERIENCE.filter((job) => job.featured && job.compact);
  const more = EXPERIENCE.filter((job) => !job.featured);

  return (
    <>
      <ol>
        {featured.map((job) => (
          <FeaturedEntry
            key={`${job.company}-${job.role}`}
            figure={job.figure}
          >
            <EntryTitle>{job.company}</EntryTitle>
            <p className="mt-1 text-balance text-sm text-subtext">{job.role}</p>
            <p className="text-sm text-subtext">{formatPeriod(job.period)}</p>
            <JobText job={job} />
          </FeaturedEntry>
        ))}
      </ol>
      <JobRows jobs={compact} />

      {more.length > 0 && (
        <SectionDisclosure
          closedLabel={`${more.length} other roles`}
          openLabel="show fewer roles"
        >
          <JobRows jobs={more} />
        </SectionDisclosure>
      )}
    </>
  );
}
