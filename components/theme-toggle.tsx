"use client";

import { buttonVariants } from "./ui/button-variants";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import dark from "@/app/art/dark.png";
import light from "@/app/art/light.png";

import dynamic from "next/dynamic";

const ThemeToggle = dynamic(() => Promise.resolve(ThemeToggleBase), {
  loading: () => <ThemeToggleSkeleton />,
  ssr: false,
});
export default ThemeToggle;

function ThemeToggleSkeleton() {
  return (
    <div
      className="flex"
      aria-hidden="true"
    >
      <div className="size-9 rounded-r-none rounded bg-card border border-accent" />
      <div className="-ml-px size-9 rounded-l-none rounded bg-card border border-border" />
    </div>
  );
}

function ThemeToggleBase() {
  const { setTheme, resolvedTheme, theme } = useTheme();
  const isDark = resolvedTheme === "dark";
  /** Escape puts the names away until you come back. */
  const [isQuiet, setQuiet] = useState(false);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const toggleSystemTheme = () => {
    if (theme !== "system") {
      setTheme("system");
      return;
    }

    setTheme(isDark ? "dark" : "light");
  };

  // The other theme's drawings, so nothing is missing for a moment.
  useEffect(() => {
    for (const { src } of [dark, light]) new Image().src = src;
  }, []);

  return (
    <div
      className="flex [&:hover>:not(:hover)>span]:opacity-0 data-quiet:[&>button>span]:hidden"
      data-quiet={isQuiet || undefined}
      onKeyDown={({ key }) => {
        if (key === "Escape") setQuiet(true);
      }}
      onBlur={() => setQuiet(false)}
      onPointerEnter={() => setQuiet(false)}
    >
      <button
        type="button"
        className={buttonVariants({
          variant: "outline",
          size: "icon-lg",
          className: "group rounded-r-none",
        })}
        onClick={toggleTheme}
        aria-label="Switch theme"
      >
        {isDark ?
          <IconMoon className="size-4" />
        : <IconSun className="size-4" />}
        <Tip>Switch theme</Tip>
      </button>
      <button
        type="button"
        className={buttonVariants({
          variant: "outline",
          size: "icon-lg",
          className: "group -ml-px rounded-l-none",
        })}
        onClick={toggleSystemTheme}
        aria-label="Follow system theme"
        aria-pressed={theme === "system"}
      >
        <IconDeviceDesktop
          className={`size-4 ${theme === "system" ? "text-accent" : "text-muted-foreground"}`}
        />
        <Tip>Follow system theme</Tip>
      </button>
    </div>
  );
}

/** The button's name, for whoever can see it. One at a time. */
function Tip({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-full mt-1 rounded border border-border bg-card p-1.5 text-sm text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}
