import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded border text-xs font-medium transition-colors [&_svg]:size-4 focus-visible:z-20",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border-transparent hover:bg-primary-foreground hover:text-primary hover:border-primary",
        outline:
          "relative bg-card text-accent-readable border-border hover:z-10 hover:border-accent",
        tertiary:
          "border-border bg-card text-accent-readable shadow-sm hover:bg-accent hover:text-accent-foreground",
      },
      size: { default: "h-8 px-2.5", lg: "h-9 px-2.5", "icon-lg": "size-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
