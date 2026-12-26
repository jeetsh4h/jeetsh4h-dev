import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts plays: 0 until the figure is properly on screen, then 1, then replays. */
export function usePlayOnView() {
  const ref = useRef<HTMLDivElement>(null);
  const [plays, setPlays] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPlays(1);
      },
      { threshold: 0.7 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, plays, replay: () => setPlays((count) => count + 1) };
}
