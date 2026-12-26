import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-md bg-card p-5 text-card-foreground ring-1 ring-foreground/10",
        className,
      )}
      {...props}
    />
  );
}
