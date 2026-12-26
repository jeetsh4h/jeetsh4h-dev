/** Everything moving in here gets on with it. */
export function hurry(element: Element) {
  for (const animation of element.getAnimations({ subtree: true }))
    if (animation.playState === "running") animation.updatePlaybackRate(3);
}
