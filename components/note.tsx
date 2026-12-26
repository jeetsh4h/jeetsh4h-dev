import type { ReactNode } from "react";

/** A few words, and an arrow onto whoever they are
    about. */
export default function Note({ children }: { children: ReactNode }) {
  return (
    <span className="note font-medium text-secondary-readable">
      <span className="note-words">{children}</span>
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="note-arrow"
          pathLength={1}
          d="M30 2C38 10 40 24 30 27C20 29 18 16 27 15C36 14 30 34 13 40"
        />
        <path
          className="note-head"
          pathLength={1}
          d="M17 30L13 40L24 41"
        />
      </svg>
    </span>
  );
}
