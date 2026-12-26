import { preload } from "react-dom";
import { IconFileCv, IconFileText } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button-variants";
import { ABOUT } from "@/lib/content/about";
import { SOCIALS } from "@/lib/content/socials";
import dark from "@/app/art/dark.png";
import light from "@/app/art/light.png";
import Bridge from "./bridge";
import ThemeToggle from "./theme-toggle";
import Text from "./text";
import LinkedText from "./linked-text";

export default function Profile() {
  for (const [scheme, { src }] of Object.entries({ dark, light }))
    preload(src, { as: "image", media: `(prefers-color-scheme: ${scheme})` });

  return (
    <header className="relative">
      <div className="absolute right-0 top-0 z-20 max-[16rem]:static max-[16rem]:mb-4">
        <ThemeToggle />
      </div>
      <div
        id="main-content"
        className="relative z-10 lg:max-w-[min(38rem,calc(50%+3.5rem))] lg:pt-8"
      >
        <h1 className="text-[min(12vw,3.5rem,(100vw-7.5rem)/5)] font-extrabold leading-none tracking-[-0.07em] text-primary max-[16rem]:text-[12vw] sm:text-7xl lg:text-[6.25rem]">
          {ABOUT.name}
        </h1>
        <p className="mt-3 text-[clamp(1rem,4.6vw,1.375rem)] font-semibold text-secondary-readable lg:mt-6">
          {ABOUT.role}
        </p>
        <p className="mt-2 max-w-[52ch] text-sm leading-relaxed sm:text-base sm:leading-relaxed">
          <Text>{ABOUT.availability}</Text>
        </p>
        <p className="mt-3 text-sm leading-relaxed sm:text-base sm:leading-relaxed">
          <LinkedText
            text={ABOUT.bio}
            links={ABOUT.textLinks}
          />
        </p>
        <div>
          <div className="mt-4 flex flex-wrap items-center gap-x-2 min-[24rem]:gap-x-4 lg:gap-x-6">
            <a
              href="/resume.pdf"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 px-3 text-sm",
              )}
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
                className="bracketed inline-flex min-h-11 min-w-6 items-center justify-center gap-1.5 text-[0.8125rem] text-primary-readable underline-offset-4 hover:underline sm:text-sm"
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
      </div>
      <div className="mt-36 sm:mt-60 lg:mt-5">
        <Bridge />
      </div>
    </header>
  );
}
