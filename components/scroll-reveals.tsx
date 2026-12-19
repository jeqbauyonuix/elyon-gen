"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          // Don't fade out content already in view after a jump or focus change.
          if (boundingClientRect.top > innerHeight / 2) {
            target.setAttribute("data-reveal", "in");
          }
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px 24px" },
    );

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const target of targets) {
      if (target.getBoundingClientRect().top >= innerHeight) {
        observer.observe(target);
      }
    }
    return () => {
      observer.disconnect();
      for (const target of targets) target.dataset.reveal = "";
    };
  }, []);

  return null;
}
