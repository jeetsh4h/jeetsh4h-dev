import Image from "next/image";

/* Cropped from the App Store listing. */
const SCREENS = [
  { src: "/movynn/home.webp", alt: "Movynn home screen with events in Mumbai" },
  { src: "/movynn/events.webp", alt: "Movynn events screen" },
];

export default function Movynn() {
  return (
    <div className="mx-auto flex w-full max-w-[27.5rem] justify-center gap-4 sm:gap-6">
      {SCREENS.map(({ src, alt }, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          width={440}
          height={548}
          unoptimized
          className={`min-w-0 flex-1 self-start [mask-image:linear-gradient(#000_72%,transparent)] rounded-t-[1.6rem] border-4 border-b-0 border-[#11111b] ${i ? "mt-8" : ""}`}
        />
      ))}
    </div>
  );
}
