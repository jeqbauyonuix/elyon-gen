"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "garden",
    alt: "Outdoor stage beside candlelit tables, with green lighting and speakers",
  },
  { src: "sound", alt: "Audio mixing desk at a garden reception" },
  {
    src: "lighting",
    alt: "Green and warm white stage lights mounted overhead",
  },
];

export function Showcase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-photo">
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          aria-hidden={i !== index}
          src={`/images/${slide.src}.webp`}
          alt={slide.alt}
          fill
          sizes="(max-width: 767px) 175vw, (max-width: 959px) 165vw, 100vw"
          preload={i === 0}
          loading={i === 0 ? undefined : "eager"}
        />
      ))}
    </div>
  );
}
