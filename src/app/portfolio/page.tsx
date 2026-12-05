"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, type ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import ScrollReveal from "@/components/ScrollReveal";
import SiteFooter from "@/components/SiteFooter";


function IntroReveal({
  children,
  direction = "left",
  delay = 0,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  delay?: number;
}) {
  const elementRef = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      const reduced = motionQuery.matches;
      setReducedMotion(reduced);

      if (reduced) {
        setVisible(true);
      }
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    if (motionQuery.matches) {
      return () => {
        motionQuery.removeEventListener("change", updateMotionPreference);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const hiddenTransform =
    direction === "left"
      ? "translate3d(-28px, 0, 0)"
      : "translate3d(28px, 0, 0)";

  return (
    <div
      ref={elementRef}
      style={{
        opacity: reducedMotion || visible ? 1 : 0,
        transform:
          reducedMotion || visible
            ? "translate3d(0, 0, 0)"
            : hiddenTransform,
        transition: reducedMotion
          ? "none"
          : `opacity ${visible ? 700 : 400}ms ease ${
              visible ? delay : 0
            }ms, transform ${visible ? 700 : 400}ms cubic-bezier(0.22, 1, 0.36, 1) ${
              visible ? delay : 0
            }ms`,
      }}
    >
      {children}
    </div>
  );
}

const projects = [
  {
    title: "SkipnQuote",
    category: "Web Application Development",
    description:
      "A business workflow application designed to support quotation management, customer records, procurement and order processes.",
    image: "/images/portfolio/skipnquote.png",
    imageAlt: "SkipnQuote application preview",
  },
  {
    title: "MyToolkitBox",
    category: "Digital Product Development",
    description:
      "A digital project focused on making useful tools and utilities accessible through a simple web experience.",
    image: "/images/portfolio/mytoolkitbox.png",
    imageAlt: "MyToolkitBox website preview",
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      {/* Page introduction */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <div className="flex flex-col items-start gap-8">
          <IntroReveal direction="left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                Our Portfolio
              </p>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Selected Projects
              </h1>
            </div>
          </IntroReveal>

          <IntroReveal direction="right" delay={150}>
            <div>
              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                At EF WON, we help businesses turn ideas and challenges into
                practical digital solutions. From custom software and web
                applications to business systems and technology integration, we
                work with clients to understand their needs and deliver solutions
                that support their goals.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Our portfolio showcases selected projects across software
                development, digital products, web experiences and business
                applications. Each project reflects our approach to understanding
                client requirements, selecting the right technologies and
                building solutions that address real business needs.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Explore our work to see what we can build, how we approach
                different challenges and how EF WON can help bring your next
                digital project to life.
              </p>
            </div>
          </IntroReveal>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
          <div className="space-y-20">
            {projects.map((project, index) => (
              <ScrollReveal key={project.title}>
                <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-slate-100 ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                      {project.category}
                    </p>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                      {project.title}
                    </h2>

                    <p className="mt-6 max-w-xl leading-8 text-muted">
                      {project.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-slate-100 px-6 py-20 sm:py-24">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Have a Project in Mind?
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something useful.
          </h2>

          <p className="mt-6 leading-8 text-muted">
            Tell us about your idea, project or business challenge. Let&apos;s
            explore how practical digital solutions can help.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-semibold text-white transition-colors hover:opacity-90"
          >
            Start a Conversation
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </section>

      <SiteFooter />
    </main>
  );
}
