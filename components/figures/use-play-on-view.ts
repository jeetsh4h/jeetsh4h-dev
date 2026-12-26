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
      ([{ intersectionRatio, intersectionRect, rootBounds }]) => {
        // Some browsers report the first sliver on screen, and a figure taller
        // than the screen never shows 70% of itself.
        const fillsScreen =
          rootBounds && intersectionRect.height >= rootBounds.height * 0.7;
        if (intersectionRatio < 0.7 && !fillsScreen) return;
        observer.disconnect();
        setPlays(1);
      },
      { threshold: [0.1, 0.3, 0.5, 0.7] },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, plays, replay: () => setPlays((count) => count + 1) };
}
