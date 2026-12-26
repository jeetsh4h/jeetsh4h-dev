import { Fragment } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { PROJECTS } from "@/lib/content/projects";
import type { ProjectItem } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import Text from "./text";
import { EntryTitle, FeaturedEntry } from "./ui/entry";
import { SectionDisclosure, sectionRowClassName } from "./ui/section";

/** Under the title, where a job has its role. */
function Stack({ stack }: { stack: string[] }) {
  return (
    <p className="mt-1 text-sm text-subtext">
      <span className="sr-only">Made with </span>
      {stack.map((tool, i) => (
        <Fragment key={tool}>
          {i > 0 && " "}
          <span className="min-[18rem]:whitespace-nowrap">
            {tool}
            {i < stack.length - 1 && <span aria-hidden="true"> ·</span>}
          </span>
        </Fragment>
      ))}
    </p>
  );
}

function ProjectText({ project }: { project: ProjectItem }) {
  return (
    <div className="max-w-[72ch] space-y-3 leading-relaxed">
      {project.summary && (
        <p>
          <Text>{project.summary}</Text>
        </p>
      )}
      <p>
        <Text>{project.description}</Text>
      </p>
      <ul className="flex flex-wrap gap-x-6">
        {project.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="bracketed inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent-readable underline decoration-accent-readable/40 underline-offset-4 hover:decoration-accent-readable"
            >
              {link.label}
              <IconArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((project) => project.featured);
  const others = PROJECTS.filter((project) => !project.featured);

  return (
    <>
      <ul>
        {featured.map((project) => (
          <FeaturedEntry
            key={project.title}
            figure={project.figure}
          >
            <EntryTitle>{project.title}</EntryTitle>
            <Stack stack={project.stack} />
            <div className="mt-3">
              <ProjectText project={project} />
            </div>
          </FeaturedEntry>
        ))}
      </ul>
      {others.length > 0 && (
        <SectionDisclosure
          closedLabel={`${others.length} more projects`}
          openLabel="show fewer projects"
        >
          <ul className="space-y-8">
            {others.map((project) => (
              <li
                key={project.title}
                className={cn(sectionRowClassName, "gap-y-2.5")}
              >
                <div>
                  <h3 className="text-lg font-bold leading-snug">
                    {project.title}
                  </h3>
                  <Stack stack={project.stack} />
                </div>
                <ProjectText project={project} />
              </li>
            ))}
          </ul>
        </SectionDisclosure>
      )}
    </>
  );
}
