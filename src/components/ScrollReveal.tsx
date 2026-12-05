
"use client";

import { useEffect, useRef, useState } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      setReducedMotion(motionQuery.matches);
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    if (motionQuery.matches) {
      setIsVisible(true);

      return () => {
        motionQuery.removeEventListener("change", updateMotionPreference);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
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

  const hiddenTransform = {
    up: "translate3d(0, 28px, 0)",
    left: "translate3d(-28px, 0, 0)",
    right: "translate3d(28px, 0, 0)",
    none: "translate3d(0, 0, 0)",
  }[direction];

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: reducedMotion || isVisible ? 1 : 0,
        transform:
          reducedMotion || isVisible
            ? "translate3d(0, 0, 0)"
            : hiddenTransform,
        transition: reducedMotion
          ? "none"
          : `opacity ${isVisible ? 700 : 400}ms ease ${
              isVisible ? delay : 0
            }ms, transform ${isVisible ? 700 : 400}ms cubic-bezier(0.22, 1, 0.36, 1) ${
              isVisible ? delay : 0
            }ms`,
      }}
    >
      {children}
    </div>
  );
}
