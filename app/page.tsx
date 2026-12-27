import type { Metadata } from "next";
import Profile from "@/components/profile";
import Experience from "@/components/experience";
import Research from "@/components/research";
import Education from "@/components/education";
import LastStop from "@/components/last-stop";
import DiaryCta from "@/components/diary-cta";
import Projects from "@/components/projects";
import { Section } from "@/components/ui/section";
import DiaryPreview from "@/components/diary-preview";
import { getPublishedDiaryEntries } from "@/lib/diary/entries";
import { ABOUT } from "@/lib/content/about";
import { EDUCATION } from "@/lib/content/education";
import { SEO } from "@/lib/content/seo";
import { SOCIALS } from "@/lib/content/socials";
import { dateStringToIsoDateTime } from "@/lib/diary/metadata";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default async function Page() {
  const [latest] = await getPublishedDiaryEntries();
  const [currentEducation, ...completedEducation] = EDUCATION;
  const affiliation =
    currentEducation ?
      {
        "@type": "CollegeOrUniversity",
        name: currentEducation.institution,
      }
    : undefined;
  const alumniOf = [
    ...new Set(completedEducation.map((entry) => entry.institution)),
  ].map((institution) => ({
    "@type": "CollegeOrUniversity",
    name: institution,
  }));

  const personSchema = {
    "@type": "Person",
    "@id": `${SEO.url}/#person`,
    name: ABOUT.name,
    alternateName: "jeetsh4h",
    url: SEO.url,
    jobTitle: ABOUT.role,
    description: SEO.description,
    sameAs: [
      ...SOCIALS.map(({ href }) => href).filter((href) =>
        href.startsWith("https://"),
      ),
      "https://scholar.google.com/citations?user=n6euv4AAAAAJ",
      "https://orcid.org/0009-0009-3339-9138",
      "https://huggingface.co/jeetsh4h",
    ],
    homeLocation: {
      "@type": "Place",
      name: ABOUT.location,
    },
    ...(affiliation ? { affiliation } : {}),
    alumniOf,
  };

  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${SEO.url}/#website`,
    name: ABOUT.name,
    url: SEO.url,
    publisher: {
      "@id": `${SEO.url}/#person`,
    },
  };

  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": `${SEO.url}/#profile-page`,
    url: SEO.url,
    name: SEO.title,
    dateModified: dateStringToIsoDateTime(SEO.updatedAt),
    mainEntity: {
      "@id": `${SEO.url}/#person`,
    },
    isPartOf: {
      "@id": `${SEO.url}/#website`,
    },
  };

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [personSchema, websiteSchema, profilePageSchema],
  }).replace(/</g, "\\u003c");

  return (
    <main className="flex-1 overflow-x-clip font-mono">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <div className="mx-auto max-w-[69.5rem] space-y-24 px-5 pb-16 pt-6 sm:px-7 sm:space-y-28 md:pt-9">
        <Profile />
        <Section
          id="experience"
          boarding={["mat", "cane", "gi"]}
        >
          <Experience />
        </Section>
        <Section
          id="projects"
          boarding={["laptop", "senior", "cat"]}
        >
          <Projects />
        </Section>
        <Section id="research">
          <Research />
        </Section>
        <Section id="education">
          <Education />
        </Section>
        {latest && (
          <Section id="diary">
            <div className="flex flex-wrap items-center gap-x-16 gap-y-8">
              <DiaryCta latestTitle={latest.title} />
              <div className="min-w-0 flex-1 basis-80">
                <DiaryPreview entry={latest} />
              </div>
            </div>
          </Section>
        )}
        <section
          id="last-stop"
          aria-labelledby="last-stop-heading"
          className="space-y-10"
        >
          <LastStop>
            <h2
              id="last-stop-heading"
              className="big"
            >
              last stop
            </h2>
          </LastStop>
        </section>
      </div>
    </main>
  );
}
