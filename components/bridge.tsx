"use client";

import { useEffect, useRef, useState } from "react";
import Cat, { usePet } from "./cat";
import Sprite, { vars, type SpriteName } from "./sprite";
import Weather from "./weather";

/** They come on in waves after dark. */
const LIGHTS: SpriteName[] = [
  "lights-0",
  "lights-1",
  "lights-2",
  "lights-3",
  "lights-4",
];

/** The drive is the only animation on the scene itself. */
const driveOf = (scene: HTMLElement | null) => scene?.getAnimations()[0];

export default function Bridge() {
  const scene = useRef<HTMLDivElement>(null);
  const road = useRef<HTMLButtonElement>(null);
  const [pose, petting] = usePet();
  const [driving, setDriving] = useState(true);
  const [drives, setDrives] = useState(0);
  const [waiting, setWaiting] = useState(false);

  function drive() {
    const taxi = driveOf(scene.current);
    if (!taxi) return;
    taxi.cancel();
    taxi.playbackRate = 1;
    taxi.play();
  }

  // On a short screen the road is below the fold, so the taxi waits for you.
  useEffect(() => {
    if (!road.current || !driveOf(scene.current)) return;
    let waited = false;
    const observer = new IntersectionObserver(
      ([{ intersectionRatio }]) => {
        const seen = intersectionRatio >= 0.6;
        setWaiting(!seen);
        if (!seen) waited = true;
        else {
          observer.disconnect();
          if (waited) drive();
          // On a slow connection it can be there before this runs.
          setDriving(driveOf(scene.current)?.playState !== "finished");
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(road.current);
    return () => observer.disconnect();
  }, []);

  /** A tap mid-drive hurries the taxi, and once it is there, sends it again. */
  function tapRoad() {
    if (driving) {
      driveOf(scene.current)?.updatePlaybackRate(3);
      return;
    }
    drive();
    setDriving(true);
    setDrives((count) => count + 1);
  }

  return (
    <div
      className="bridge relative"
      data-driving={driving}
      data-parked={waiting || undefined}
    >
      <div
        ref={scene}
        className="scene"
        role="img"
        aria-label="Me on top of a giant cat, watching a taxi cross one bridge from rainy Mumbai to snowy New York"
        onAnimationEnd={({ animationName }) => {
          if (animationName === "bridge-drive") setDriving(false);
        }}
      >
        <Sprite name="cities" />
        {LIGHTS.map((name, wave) => (
          <div
            key={name}
            className="lights"
            style={vars({ "--wave": wave })}
          >
            <Sprite name={name} />
          </div>
        ))}
        <Cat pose={pose} />
        <Sprite name="front" />
        {/* The same drive twice, each half showing its own city's cab. */}
        <div className="half [clip-path:inset(0_50%_0_0)]">
          <Sprite
            name="cab-mumbai"
            className="bridge-taxi"
          />
        </div>
        <div className="half [clip-path:inset(0_0_0_50%)]">
          <Sprite
            name="cab-new-york"
            className="bridge-taxi"
          />
        </div>
        <Sprite name="towers" />
        {/* Once wet, the streets stay wet through a replay. */}
        <Sprite
          name="aftermath"
          className={drives ? undefined : "bridge-aftermath"}
        />
        <Sprite
          name="again"
          className="bridge-again"
        />
      </div>
      {!waiting && <Weather key={drives} />}
      <button
        ref={road}
        type="button"
        aria-label={
          driving ? "Hurry the taxi" : (
            "Send the taxi from Mumbai to New York again"
          )
        }
        className="bridge-road"
        onClick={tapRoad}
      />
      <button
        type="button"
        aria-label="Pet the cat"
        className="cat-pet"
        {...petting}
      />
    </div>
  );
}
