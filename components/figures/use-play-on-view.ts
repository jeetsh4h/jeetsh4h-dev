import { useEffect, useRef, useState } from "react";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)");
export const prefersReducedMotion = () => reducedMotion().matches;

/** For somebody who asks for less motion while things are already moving. */
export function onReducedMotion(settle: () => void) {
  const query = reducedMotion();
  const change = () => query.matches && settle();
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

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
