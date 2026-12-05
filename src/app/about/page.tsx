import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ScrollReveal from "@/components/ScrollReveal";
import SiteFooter from "@/components/SiteFooter";

const values = [
  {
    number: "01",
    title: "Practical Thinking",
    description:
      "We focus on understanding the problem first and choosing technology that addresses the actual need, without introducing unnecessary complexity.",
  },
  {
    number: "02",
    title: "Purposeful Development",
    description:
      "Every project should have a clear purpose. We approach design and development with attention to how the final solution will be used.",
  },
  {
    number: "03",
    title: "Quality & Reliability",
    description:
      "We value thoughtful implementation, maintainable solutions and attention to the details that make technology dependable.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Technology and business needs evolve. We believe in learning, adapting and improving solutions as requirements change.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by learning about your business, your objectives and the challenge you want to address.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify suitable technologies, define the scope of work and establish a practical direction for the project.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop the agreed solution with attention to usability, functionality and the requirements of your project.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review the result, address feedback and identify opportunities for refinement where needed.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      {/* Page Introduction */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div className="flex flex-col items-start gap-8">
          <ScrollReveal direction="left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                About EF WON
              </p>

              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Technology built around real business needs.
              </h1>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="max-w-4xl space-y-5">
              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                EF WON is a technology solutions company focused on helping
                businesses make practical use of digital technology. We work
                across software development, websites and e-commerce, cloud
                infrastructure, AI integration, data management and creative
                services.
              </p>

              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                We believe technology should serve a purpose. Whether a
                business needs to establish its online presence, improve an
                existing system, automate a process or develop a new digital
                product, our focus is on understanding the requirement and
                delivering a solution that makes sense.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Who We Are */}
      <section id="who-we-are" className="bg-slate-100 px-6 py-24 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 sm:px-2 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <ScrollReveal direction="left">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
                Who We Are
              </p>

              <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                A technology partner focused on getting things done.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="space-y-6 md:pt-2">
              <p className="text-lg leading-8 text-muted">
                Businesses have different goals, workflows and technical
                challenges. We recognise that the right solution for one
                organisation may not be the right solution for another.
              </p>

              <p className="leading-8 text-muted">
                That is why our work starts with the business requirement,
                rather than assuming that every challenge needs the same
                technology or approach. We aim to make digital solutions
                understandable, useful and appropriate for the people and
                organisations using them.
              </p>

              <p className="leading-8 text-muted">
                Our work brings together technical development and practical
                problem-solving to help clients build, improve and manage their
                digital operations.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-8 sm:px-2 md:flex-row md:items-center md:gap-12">
          <ScrollReveal direction="left">
            <div className="shrink-0">
              <Image
                src="/images/about/founder.jpeg"
                alt="Abdul-Hammed Adeagbo, Founder of EF WON"
                width={320}
                height={400}
                className="h-48 w-40 rounded-xl border border-border object-cover object-center sm:h-56 sm:w-44"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                Meet the Founder
              </p>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Abdul-Hammed Adeagbo
              </h2>

              <p className="mt-3 font-medium text-primary">
                Software Engineer &amp; Digital Solutions Specialist
              </p>

              <div className="mt-6 space-y-4 leading-8 text-muted">
                <p>
                  I work across software development and digital solutions,
                  helping businesses build, improve and manage the systems
                  they rely on.
                </p>

                <p>
                  My work spans web applications, backend systems, AI
                  integration, cloud infrastructure, data management and
                  automation. Through EF WON, I bring these capabilities
                  together to help clients address practical challenges
                  with technology.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5 text-sm font-semibold">
                <a
                  href="https://github.com/abdulh4s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/abdul-hammed-adeagbo-404512431/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://x.com/AdeagboHA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary"
                >
                  X <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="mailto:adeagbo@ef-won.com"
                  className="text-muted transition-colors hover:text-primary"
                >
                  Email <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What We Do */}
      <section id="what-we-do" className="px-6 py-24 sm:py-28">
        <div className="mx-auto w-full max-w-7xl sm:px-2">
          <ScrollReveal className="mb-14 max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
              What We Do
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Different capabilities. One practical approach.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              We provide digital and technical services that help businesses
              establish their presence, develop useful systems and address
              operational challenges.
            </p>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2">
            <ScrollReveal>
              <article className="h-full rounded-xl border border-border bg-surface p-7 sm:p-9">
                <h3 className="text-xl font-bold">Build Digital Products</h3>
                <p className="mt-4 leading-8 text-muted">
                  We develop websites, web applications, backend systems and
                  custom digital products around specific business
                  requirements.
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <article className="h-full rounded-xl border border-border bg-surface p-7 sm:p-9">
                <h3 className="text-xl font-bold">Improve Business Operations</h3>
                <p className="mt-4 leading-8 text-muted">
                  We help improve existing processes through software
                  enhancements, AI integration, automation and data
                  management.
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <article className="h-full rounded-xl border border-border bg-surface p-7 sm:p-9">
                <h3 className="text-xl font-bold">Support Digital Infrastructure</h3>
                <p className="mt-4 leading-8 text-muted">
                  We work with cloud infrastructure, Linux servers, deployment,
                  databases and the technical services that support digital
                  applications.
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <article className="h-full rounded-xl border border-border bg-surface p-7 sm:p-9">
                <h3 className="text-xl font-bold">Strengthen Digital Presence</h3>
                <p className="mt-4 leading-8 text-muted">
                  We support businesses with websites, e-commerce platforms,
                  graphic design, branding, email communication and search
                  optimisation.
                </p>
              </article>
            </ScrollReveal>
          </div>

          <div className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3"
            >
              Explore Our Services
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-slate-950 px-6 py-24 text-white sm:py-28">
        <div className="mx-auto w-full max-w-7xl sm:px-2">
          <ScrollReveal className="mb-14 max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
              Our Approach
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              From understanding the problem to delivering the solution.
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              A good result starts with a clear understanding of what needs to
              be achieved. We use a straightforward process to keep the work
              focused on the intended outcome.
            </p>
          </ScrollReveal>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 100}>
                <article className="border-t border-slate-700 pt-6">
                  <span className="text-sm font-semibold tracking-widest text-blue-400">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold">{step.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {step.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-24 sm:py-28">
        <div className="mx-auto w-full max-w-7xl sm:px-2">
          <ScrollReveal className="mb-14 max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
              What Guides Us
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              The principles behind our work.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              Our approach is shaped by a few straightforward principles that
              guide how we understand projects, make technical decisions and
              deliver solutions.
            </p>
          </ScrollReveal>

          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {values.map((value, index) => (
              <ScrollReveal key={value.number} delay={(index % 2) * 100}>
                <article className="border-t border-border pt-6">
                  <span className="text-sm font-semibold tracking-widest text-primary">
                    {value.number}
                  </span>

                  <h3 className="mt-4 text-xl font-bold">{value.title}</h3>

                  <p className="mt-3 leading-8 text-muted">
                    {value.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-slate-100 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
              Work With EF WON
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Have a project or a business challenge to solve?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted">
              Tell us what you are working on. We would be glad to understand
              your requirements and explore how the right technology can help.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-7 py-3.5 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore Our Services
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-7 py-3.5 font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                View Our Portfolio
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
