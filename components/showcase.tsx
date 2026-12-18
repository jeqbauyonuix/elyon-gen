"use client";

import { useState } from "react";
import { business } from "@/lib/business";

const posts = [
  {
    text: "We provide lights and sound rental services for birthdays, weddings, programs, church events, celebrations, and other special occasions.",
    source: "Facebook bio",
    href: business.facebook,
    lang: "en",
  },
  {
    text: "Kami na ang bahala sa Lights and Sounds mo! Enjoy quality audio, professional lighting, at maaasahang service sa sulit na presyo.",
    source: "Facebook post",
    href: "https://www.facebook.com/photo/?fbid=122145288921341915",
    lang: "fil",
  },
  {
    text: "Lights & Sounds Rental with Event Backdrop. Maraming salamat po sa tiwala!",
    source: "Laguna event",
    href: business.reel,
    lang: "fil",
  },
];

export function Showcase() {
  const [index, setIndex] = useState(0);
  const post = posts[index];

  return (
    <section
      className="showcase"
      aria-label="From Elyon Gen"
      aria-roledescription="carousel"
    >
      <figure aria-live="polite" aria-atomic="true">
        <blockquote lang={post.lang} cite={post.href}>
          “{post.text}”
        </blockquote>
        <figcaption>
          <a href={post.href} target="_blank" rel="noopener noreferrer">
            Elyon Gen <span>{post.source}</span>
          </a>
        </figcaption>
      </figure>
      <div className="dots">
        {posts.map(({ source }, i) => (
          <button
            key={source}
            type="button"
            aria-label={`Show ${source}`}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
