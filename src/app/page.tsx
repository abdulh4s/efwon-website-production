import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import HeroSlideshow from "@/components/HeroSlideshow";
import ScrollReveal from "@/components/ScrollReveal";
import SiteFooter from "@/components/SiteFooter";

const services = [
  {
    title: "Web & Application Development",
    description:
      "Custom web applications, backend systems, APIs, feature development and application improvements.",
    image: "/images/services/web-application-development.webp",
  },
  {
    title: "Website & E-commerce Solutions",
    description:
      "Business websites, WordPress, WooCommerce and Shopify development, customisation and maintenance.",
    image: "/images/services/website-ecommerce-solutions.webp",
  },
  {
    title: "Cloud Infrastructure & DevOps",
    description:
      "Linux server administration, cloud setup, application deployment, Docker, databases and maintenance.",
    image: "/images/services/cloud-infrastructure-devops.webp",
  },
  {
    title: "AI Integration & Automation",
    description:
      "AI-powered features, chatbots, API integrations and intelligent business workflow automation.",
    image: "/images/services/ai-integration-automation.webp",
  },
  {
    title: "Data Management & Processing",
    description:
      "Data cleaning, transformation, extraction, migration, validation and spreadsheet automation.",
    image: "/images/services/data-management-processing.webp",
  },
  {
    title: "Graphic Design & Branding",
    description:
      "Logo design, brand identity, promotional graphics, social media designs and business materials.",
    image: "/images/services/graphic-design-branding.webp",
  },
  {
    title: "Email Development & Communication",
    description:
      "HTML email templates, newsletters, campaign setup and email automation.",
    image: "/images/services/email-development-communication.webp",
  },
  {
    title: "Search Optimisation & Website Analytics",
    description:
      "SEO, AEO, GEO, analytics configuration and website performance analysis.",
    image: "/images/services/search-optimisation-analytics.webp",
  },
];

const reasons = [
  {
    number: "01",
    title: "Independent & Personal",
    description:
      "Work directly with the professional responsible for understanding and delivering your project.",
  },
  {
    number: "02",
    title: "Practical Solutions",
    description:
      "Focus on solving real problems with appropriate technology rather than unnecessary complexity.",
  },
  {
    number: "03",
    title: "Versatile Expertise",
    description:
      "Access a range of digital services spanning software, infrastructure, AI, data and creative work.",
  },
  {
    number: "04",
    title: "Quality & Reliability",
    description:
      "Thoughtful implementation with attention to functionality, maintainability and dependable results.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteHeader />

      <HeroSlideshow />

      {/* What We Do */}
      <section className="bg-background px-6 py-24 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl px-6 sm:px-8 items-start gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <ScrollReveal direction="left">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
                What We Do
              </p>

              <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Technology that works for your business.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="space-y-6 md:pt-10">
              <p className="text-lg leading-8 text-muted">
                EF WON provides practical digital solutions that help
                businesses establish their online presence, improve operations,
                solve technical challenges and make better use of technology.
              </p>

              <p className="leading-8 text-muted">
                From custom software and cloud infrastructure to AI integration,
                data management and creative services, every solution is
                approached with a focus on functionality, reliability and real
                business needs.
              </p>

              <Link
                href="/about#what-we-do"
                className="inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
              >
                Explore What We Do
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-slate-100 px-6 py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
          <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Services
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Digital solutions for different business needs.
            </h2>

            <p className="mt-6 leading-7 text-muted">
              From building digital products to improving existing systems,
              we provide practical services to support your business at every
              stage.
            </p>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={(index % 4) * 100}>
                <article className="h-full overflow-hidden rounded-xl border border-border bg-surface transition-all hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {service.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-semibold text-white transition-colors hover:opacity-90"
            >
              Explore All Services
              <span aria-hidden="true">→</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="bg-background px-6 py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
          <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Selected Work
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ideas brought to life through technology.
            </h2>

            <p className="mt-6 leading-7 text-muted">
              Explore selected projects and practical demonstrations of
              problem-solving, development and digital creativity.
            </p>
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-2">
            <ScrollReveal>
              {/* SkipnQuote */}
              <article className="group relative isolate flex min-h-[380px] items-end overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/portfolio/skipnquote.png"
                  alt="SkipnQuote landing page"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 transition-opacity duration-500 group-hover:opacity-0" />

                <div className="relative z-10 p-8 text-white transition-all duration-500 group-hover:-translate-y-2 group-hover:opacity-0">
                  <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                    Web Application Development
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">SkipnQuote</h3>

                  <p className="mt-3 max-w-md leading-7 text-white">
                    A business workflow application designed to support
                    quotation management, customer records, procurement and
                    order processes.
                  </p>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              {/* MyToolkitBox */}
              <article className="group relative isolate flex min-h-[380px] items-end overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/portfolio/mytoolkitbox.png"
                  alt="MyToolkitBox landing page"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 transition-opacity duration-500 group-hover:opacity-0" />

                <div className="relative z-10 p-8 text-white transition-all duration-500 group-hover:-translate-y-2 group-hover:opacity-0">
                  <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                    Digital Product Development
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">MyToolkitBox</h3>

                  <p className="mt-3 max-w-md leading-7 text-white">
                    A digital project focused on making useful tools and
                    utilities accessible through a simple web experience.
                  </p>
                </div>
              </article>
            </ScrollReveal>
          </div>

          <ScrollReveal className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-semibold text-white transition-all hover:gap-3 hover:opacity-90"
            >
              Explore Full Portfolio
              <span aria-hidden="true">→</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* About EF WON */}
      <section id="about" className="bg-slate-100 px-6 py-24">
        <div className="mx-auto grid w-full max-w-7xl px-6 sm:px-8 items-center gap-12 md:grid-cols-2">
          <ScrollReveal direction="left">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                About EF WON
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Independent thinking. Practical digital solutions.
              </h2>

              <p className="mt-6 leading-8 text-muted">
                EF WON is an independent digital solutions business focused on
                helping individuals and organisations make better use of
                technology.
              </p>

              <p className="mt-4 leading-8 text-muted">
                The work combines software development, infrastructure, AI
                integration, data management and creative services to address
                practical business needs.
              </p>

              <p className="mt-4 leading-8 text-muted">
                Every project is approached with curiosity, attention to detail
                and a commitment to delivering solutions that are useful,
                maintainable and fit for purpose.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:opacity-90"
              >
                More About EF WON
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="flex min-h-80 items-center justify-center rounded-2xl border border-border bg-slate-900 p-10 text-center text-white">
              <div>
                <p className="text-sm uppercase tracking-widest text-blue-400">
                  Independent Digital Solutions
                </p>

                <p className="mt-4 text-3xl font-bold">EF{"  "}WON</p>

                <p className="mt-3 text-sm text-slate-300">
                  Practical thinking. Thoughtful execution.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why EF WON */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
          <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Why EF WON
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              A thoughtful approach to digital solutions.
            </h2>

            <p className="mt-6 leading-7 text-muted">
              Good digital solutions start with understanding the problem.
              Every engagement is approached with practicality, care and
              attention to what matters.
            </p>
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item, index) => (
              <ScrollReveal key={item.number} delay={index * 100}>
                <article className="h-full border-l-2 border-primary pl-6">
                  <span className="text-sm font-semibold text-primary">
                    {item.number}
                  </span>

                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-slate-950 px-6 py-24 text-center text-white">
        <ScrollReveal className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Let&apos;s Work Together
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Have an idea or a challenge to solve?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Let&apos;s turn your business needs into practical digital
            solutions. Start a conversation about your next project.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Start a Conversation
          </Link>
        </ScrollReveal>
      </section>

      {/* Shared Footer */}
    <SiteFooter />
    </main>
  );
}
