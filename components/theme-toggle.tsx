"use client";

import { buttonVariants } from "./ui/button-variants";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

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

  return (
    <div className="flex">
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              className={buttonVariants({
                variant: "outline",
                size: "icon-lg",
                className: "rounded-r-none",
              })}
              onClick={toggleTheme}
              aria-label="Switch theme"
            >
              {isDark ?
                <IconMoon className="size-4" />
              : <IconSun className="size-4" />}
            </button>
          }
        />
        <TooltipContent
          side="bottom"
          alignOffset={2}
        >
          Switch theme
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              className={buttonVariants({
                variant: "outline",
                size: "icon-lg",
                className: "-ml-px rounded-l-none",
              })}
              onClick={toggleSystemTheme}
              aria-label="Follow system theme"
              aria-pressed={theme === "system"}
            >
              <IconDeviceDesktop
                className={`size-4 ${theme === "system" ? "text-accent" : "text-muted-foreground"}`}
              />
            </button>
          }
        />
        <TooltipContent side="bottom">Follow system theme</TooltipContent>
      </Tooltip>
    </div>
  );
}
