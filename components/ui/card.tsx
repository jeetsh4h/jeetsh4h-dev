import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  variant,
  ...props
}: ComponentProps<"div"> & { variant?: "content" | "interactive" }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-md bg-card p-5 text-card-foreground ring-1 ring-foreground/10",
        variant === "interactive" &&
          "group relative transition-colors hover:ring-accent has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring",
        className,
      )}
      {...props}
    />
  );
}
