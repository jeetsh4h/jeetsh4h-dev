import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

/** Drawing on top, controls and a one-line explanation underneath. */
export function Figure({
  ref,
  label,
  note,
  controls,
  children,
}: {
  ref?: Ref<HTMLDivElement>;
  label: string;
  note: ReactNode;
  controls?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className="min-w-0 text-foreground"
    >
      {children}
      <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-4">
        <p
          aria-live="polite"
          className="flex-1 basis-40 text-balance text-xs leading-relaxed text-subtext"
        >
          {note}
        </p>
        {controls && (
          <div className="-mr-2 ml-auto flex flex-wrap gap-1">{controls}</div>
        )}
      </div>
    </div>
  );
}

export function FigureButton({
  pressed,
  onClick,
  children,
}: {
  pressed?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="group/button min-h-11 cursor-pointer px-2 text-[0.8125rem] text-foreground aria-pressed:text-primary-readable"
    >
      <span
        className={cn(
          "border-b-2 border-border pb-1 transition-colors group-hover/button:border-subtext group-aria-pressed/button:border-primary",
          pressed === undefined && "text-accent-readable",
          pressed === false && "border-dotted border-subtext/60",
        )}
      >
        {children}
      </span>
    </button>
  );
}
