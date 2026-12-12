"use client";

import { useEffect } from "react";

export default function ScrollRevealObserver() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = document.querySelectorAll(
      "[data-reveal]:not(.is-revealed)",
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            const finishReveal = (event) => {
              if (event.animationName !== "scroll-reveal-enter") return;

              entry.target.classList.remove("is-revealing");
              entry.target.removeEventListener("animationend", finishReveal);
              entry.target.removeEventListener("animationcancel", finishReveal);
            };

            entry.target.addEventListener("animationend", finishReveal);
            entry.target.addEventListener("animationcancel", finishReveal);
            entry.target.classList.add("is-revealed", "is-revealing");
            entry.target.classList.remove("reveal-pending");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    targets.forEach((target) => {
      target.classList.add("reveal-pending");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
