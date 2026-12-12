"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const shouldPlay = isVisible && !prefersReducedMotion;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches);
    };
    const section = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    if (section) observer.observe(section);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!shouldPlay) {
      video.pause();
      return;
    }

    video.play().catch((error) => {
      if (error.name !== "AbortError") {
        console.error("Unable to play the hero background video.", error);
      }
    });
  }, [shouldPlay]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cabin px-6 pt-13"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay={shouldPlay}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/thumb-ocean.jpg"
        aria-hidden="true"
      >
        <source src="/videos/hero-train-background.mp4" type="video/mp4" />
      </video>
      <div className="hero-transition-overlay pointer-events-none absolute inset-0 z-[1]"></div>

      <div className="hero-window-copy">
        <div>
          <h1
            data-reveal
            data-reveal-order="0"
            className="text-3xl font-semibold leading-[1.1] tracking-tight text-moonlight drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Design with clarity,<br />
            <span className="text-terracotta drop-shadow-md">
              Build with soul
            </span>
          </h1>

          <p
            data-reveal
            data-reveal-order="1"
            className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-moonlight/90 drop-shadow-md sm:text-base sm:leading-8 md:text-lg"
          >
            Combining creativity and technology through UI/UX design and software development. Exploring ideas and turning them into functional, user centered solutions.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              data-reveal
              data-reveal-order="2"
              href="#projects"
              className="rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracotta/25 transition duration-300 hover:-translate-y-0.5 hover:bg-terracotta-hover active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore My Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
