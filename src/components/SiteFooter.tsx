import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function SiteFooter() {
  return (
      <footer className="border-t border-white/10 bg-slate-950 px-6 py-12 text-white">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Link
  href="/"
  aria-label="EF-WON home"
  className="inline-flex items-center"
>
  <Image
    src="/images/efwon-logo-white.svg"
    alt="EF-WON — Independent Digital Solutions"
    width={377}
    height={98}
    className="h-auto w-[150px] sm:w-[170px]"
  />
</Link>

                <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
                  Independent Digital Solutions. Practical technology and
                  creative solutions for business needs.
                </p>
              </div>

              <div>
                <h3 className="font-semibold">Explore</h3>

                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li>
                    <Link href="/" className="hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="hover:text-white">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" className="hover:text-white">
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white">
                      About
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">Services</h3>

                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li>Web & Application Development</li>
                  <li>Cloud Infrastructure & DevOps</li>
                  <li>AI Integration & Automation</li>
                  <li>Graphic Design & Branding</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold">Get in Touch</h3>

                <p className="mt-4 text-sm text-slate-400">
                  Have a project or business challenge?
                </p>

                <Link
                  href="/contact"
                  className="mt-4 inline-block text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Contact EF WON →
                </Link>

                <p className="mt-3 text-sm text-slate-400">
                  hello@ef-won.com
                </p>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
              © 2026 EF WON. All rights reserved.
            </div>
          </div>
        </ScrollReveal>
      </footer>
  );
}
