
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  "/images/hero/software-web.webp",
  "/images/hero/cloud-infrastructure.webp",
  "/images/hero/ai-automation.webp",
  "/images/hero/data-communication.webp",
  "/images/hero/creative-growth.webp",
  "/images/hero/founder-presentation.webp",
];

const headings = [
  "Digital Solutions Built Around Your Business",
  "Reliable Infrastructure for a Connected World",
  "Make Technology Work Smarter for You",
  "Turn Information Into Better Decisions",
  "Build a Stronger Digital Presence",
  "From Your Vision to Digital Reality",
];

export default function HeroSlideshow() {
  const heroRef = useRef<HTMLElement>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [activeHeading, setActiveHeading] = useState(0);
  const [displayedHeading, setDisplayedHeading] = useState(headings[0]);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [hasStartedTyping, setHasStartedTyping] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect viewport visibility and reduced-motion preference.
  useEffect(() => {
    const element = heroRef.current;
    if (!element) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      setReducedMotion(motionQuery.matches);
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  // Background slideshow: changes every 16 seconds.
  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 16000);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  // Heading sequence: hold, gently fade out, pause, then type the next heading.
  useEffect(() => {
    if (reducedMotion) return;

    let timeout: ReturnType<typeof setTimeout>;

    if (!hasStartedTyping) {
      timeout = setTimeout(() => {
        setIsFadingOut(true);
        setHasStartedTyping(true);
      }, 6000);
    } else if (isFadingOut) {
      timeout = setTimeout(() => {
        setDisplayedHeading("");
        setActiveHeading((current) => (current + 1) % headings.length);
        setIsFadingOut(false);
      }, 700);
    } else {
      const nextHeading = headings[activeHeading];

      if (displayedHeading.length < nextHeading.length) {
        const nextCharacter = nextHeading[displayedHeading.length];

        const typingDelay =
          nextCharacter === " "
            ? 180
            : [".", ",", ":", ";"].includes(nextCharacter)
              ? 350
              : 120;

        timeout = setTimeout(() => {
          setDisplayedHeading(
            nextHeading.slice(0, displayedHeading.length + 1)
          );
        }, typingDelay);
      } else {
        timeout = setTimeout(() => {
          setIsFadingOut(true);
        }, 6000);
      }
    }

    return () => clearTimeout(timeout);
  }, [
    activeHeading,
    displayedHeading,
    hasStartedTyping,
    isFadingOut,
    reducedMotion,
  ]);

  // Pause briefly before typing the next heading.
  useEffect(() => {
    if (
      reducedMotion ||
      !hasStartedTyping ||
      isFadingOut ||
      displayedHeading !== ""
    ) {
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedHeading(headings[activeHeading].slice(0, 1));
    }, 300);

    return () => clearTimeout(timeout);
  }, [
    activeHeading,
    displayedHeading,
    hasStartedTyping,
    isFadingOut,
    reducedMotion,
  ]);

  const revealStyle = (delay: number) => ({
    opacity: reducedMotion || isInView ? 1 : 0,
    transform:
      reducedMotion || isInView
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 24px, 0)",
    transition: reducedMotion
      ? "none"
      : `opacity ${isInView ? 700 : 400}ms ease ${
          isInView ? delay : 0
        }ms, transform ${isInView ? 700 : 400}ms cubic-bezier(0.22, 1, 0.36, 1) ${
          isInView ? delay : 0
        }ms`,
  });

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-[620px] items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-center text-white"
    >
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-10">
        {slides.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            <Image
              src={src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-slate-950/65" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/30 via-slate-950/20 to-slate-950/70" />

      {/* Hero content */}
      <div className="mx-auto w-full max-w-4xl">
        <p
          className="mb-6 text-base font-semibold uppercase tracking-[0.25em] text-blue-400"
          style={revealStyle(100)}
        >
          Independent Digital Solutions
        </p>

        <h1
          aria-live="polite"
          className={`min-h-[2.2em] text-4xl font-bold leading-[1.1] tracking-tight transition-opacity duration-700 ease-in-out motion-reduce:transition-none sm:text-5xl md:text-7xl ${
            isFadingOut ? "opacity-0" : "opacity-100"
          }`}
          style={revealStyle(250)}
        >
          {displayedHeading}
        </h1>

        <p
          className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl"
          style={revealStyle(450)}
        >
          Practical software development, cloud infrastructure, AI
          integration and creative digital services to help businesses move
          forward.
        </p>

        {/* Buttons */}
        <div
          className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          style={revealStyle(650)}
        >
          <a
            href="#services"
            className="rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Explore Services
          </a>

          <a
            href="#portfolio"
            className="rounded-lg border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            View Portfolio
          </a>
        </div>
      </div>

      {/* Slide indicators */}
      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3"
        aria-label="Hero slides"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={activeSlide === index}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? "w-8 bg-blue-400"
                : "w-2.5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
