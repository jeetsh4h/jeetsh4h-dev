import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"span"> & {
  size?: "default" | "xs";
}) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit items-center rounded bg-input/20 px-2 py-0.5 text-xs text-foreground",
        size === "xs" && "text-[11px]",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
