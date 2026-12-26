import { IconFileCv, IconFileText } from "@tabler/icons-react";
import { buttonVariants } from "./ui/button-variants";
import { ABOUT } from "@/lib/content/about";
import { SOCIALS } from "@/lib/content/socials";
import Bridge from "./bridge";
import ThemeToggle from "./theme-toggle";
import LinkedText from "./linked-text";
import DiaryCta from "./diary-cta";

export default function Profile({ latestEntry }: { latestEntry?: string }) {
  return (
    <header>
      <div className="flex items-start justify-between gap-2">
        <h1 className="text-[clamp(2.125rem,10.9vw,3.125rem)] font-bold leading-tight tracking-[-0.06em] text-primary [text-shadow:0_0_2rem_var(--glow)] md:text-6xl lg:text-[4.125rem]">
          {ABOUT.name}
        </h1>
        <ThemeToggle />
      </div>
      <div className="mt-1 grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 min-[54rem]:grid-cols-[minmax(0,1fr)_21.25rem]">
        <div>
          <p className="text-[clamp(0.875rem,4vw,1.125rem)] font-semibold text-secondary-readable">
            {ABOUT.role} in {ABOUT.location}
          </p>
          <p className="mt-1 text-balance text-sm sm:text-base">
            {ABOUT.availability}
          </p>
          <p className="mt-4 max-w-[66ch] text-sm leading-relaxed sm:text-base sm:leading-relaxed">
            <LinkedText
              text={ABOUT.bio}
              links={ABOUT.textLinks}
            />
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-2 min-[24rem]:gap-x-4 lg:gap-x-6">
            <a
              href="/resume.pdf"
              className={buttonVariants({
                size: "lg",
                className: "h-10 px-3 text-sm",
              })}
            >
              <IconFileText aria-hidden="true" />
              Résumé
            </a>
            {[
              { href: "/cv.pdf", label: "CV", icon: IconFileCv },
              ...SOCIALS,
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 min-w-6 items-center justify-center gap-1.5 text-[0.8125rem] text-primary-readable underline-offset-4 hover:underline sm:text-sm"
              >
                <Icon
                  className="hidden size-5 sm:block"
                  aria-hidden="true"
                />
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-5 flex justify-center overflow-x-clip max-sm:-mx-[30px] max-sm:-mb-3 max-sm:mt-2 max-sm:scale-85 min-[54rem]:mt-0 min-[54rem]:overflow-visible">
          <DiaryCta latestTitle={latestEntry} />
        </div>
      </div>
      <div className="mt-3">
        <Bridge />
      </div>
    </header>
  );
}
