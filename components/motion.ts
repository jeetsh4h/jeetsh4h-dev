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

/** Everything moving in here gets on with it. */
export function hurry(element: Element) {
  for (const animation of element.getAnimations({ subtree: true }))
    if (animation.playState === "running") animation.updatePlaybackRate(3);
}
