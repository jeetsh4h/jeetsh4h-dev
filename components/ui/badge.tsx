import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit items-center rounded bg-input/20 px-2 py-0.5 text-sm text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
