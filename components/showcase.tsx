"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { business } from "@/lib/business";

const posts = [
  {
    text: "We provide lights and sound rental services for birthdays, weddings, programs, church events, celebrations, and other special occasions.",
    href: business.facebook,
    lang: "en",
  },
  {
    text: "Kami na ang bahala sa Lights and Sounds mo! Enjoy quality audio, professional lighting, at maaasahang service sa sulit na presyo.",
    href: "https://www.facebook.com/photo/?fbid=122145288921341915",
    lang: "fil",
  },
  {
    text: "Lights & Sounds Rental with Event Backdrop. Maraming salamat po sa tiwala!",
    href: business.reel,
    lang: "fil",
  },
];

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function Showcase() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotion).matches,
    () => true,
  );
  const playing = playback ?? !prefersReducedMotion;

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || hovered || !visible) return;

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % posts.length);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [hovered, index, playing, visible]);

  return (
    <section
      ref={section}
      className="showcase"
      aria-label="From Elyon Gen"
      aria-roledescription="carousel"
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="dots" data-reveal>
        <button
          className="showcase-playback"
          type="button"
          aria-label={playing ? "Pause quote rotation" : "Start quote rotation"}
          onClick={() => setPlayback(!playing)}
        >
          {playing ? (
            <Pause size={16} aria-hidden />
          ) : (
            <Play size={16} aria-hidden />
          )}
        </button>
        {posts.map(({ href }, i) => (
          <button
            key={href}
            type="button"
            aria-label={`Show quote ${i + 1}`}
            aria-pressed={index === i}
            onFocus={() => setPlayback(false)}
            onClick={() => {
              setPlayback(false);
              setIndex(i);
            }}
          />
        ))}
      </div>
      <div
        className="showcase-quotes"
        data-reveal
        aria-live={playing && !hovered ? "off" : "polite"}
      >
        {posts.map((post, i) => (
          <figure key={post.href} aria-hidden={index !== i} inert={index !== i}>
            <blockquote lang={post.lang} cite={post.href}>
              “{post.text}”
            </blockquote>
            <figcaption>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={() => setPlayback(false)}
              >
                {business.name}
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
