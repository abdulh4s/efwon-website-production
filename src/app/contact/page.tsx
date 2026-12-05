import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="mb-14 max-w-3xl">
          <ScrollReveal direction="left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              Contact EF WON
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Let&apos;s talk about your next project.
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Whether you&apos;re looking to build a digital product, improve an
              existing system or find a practical solution to a business
              challenge, we&apos;d like to hear from you.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <ScrollReveal direction="left">
            <aside className="space-y-9">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  Start a conversation.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Tell us a little about what you have in mind. We&apos;ll review
                  your enquiry and get back to you using the email address you
                  provide.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <Link
                  href="mailto:hello@ef-won.com"
                  className="mt-2 inline-block text-base font-medium text-blue-700 hover:text-blue-800"
                >
                  hello@ef-won.com
                </Link>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  What happens next?
                </p>
                <ol className="mt-4 space-y-5">
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                      01
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Enquiry received
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        We&apos;ll receive your message and assign it a reference.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                      02
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Requirements reviewed
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        We&apos;ll review your message to understand what you need.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                      03
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        We get back to you
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        We&apos;ll contact you by email to discuss the next steps.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </aside>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
