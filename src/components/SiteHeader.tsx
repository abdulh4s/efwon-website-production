
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  const activeNavigationItem =
    navigation.find((item) => item.href === pathname)?.label ?? "";

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const linkClass = (label: string) => {
    const active = activeNavigationItem === label;

    return `group relative flex h-full items-center justify-center px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
      active
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-blue-50/70 hover:text-blue-700"
    }`;
  };

  const drawerLinkClass = (label: string) => {
    const active = activeNavigationItem === label;

    return `group flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
      active
        ? "bg-blue-50 text-blue-700"
        : "text-slate-700 hover:bg-blue-50/70 hover:text-blue-700"
    }`;
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[72px] border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-6"
        >
          {/* Brand */}
          <Link
            href="/"
            aria-label="EF WON home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/images/efwon-logo.svg"
              alt="EF-WON — Independent Digital Solutions"
              width={377}
              height={98}
              priority
              className="h-auto w-[150px] sm:w-[170px]"
            />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden h-full items-center lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={
                  activeNavigationItem === item.label ? "page" : undefined
                }
                className={linkClass(item.label)}
              >
                {item.label}

                {activeNavigationItem === item.label && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 lg:inline-flex"
          >
            Let&apos;s Talk
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile navigation drawer */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden ${
          menuOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`absolute inset-0 h-full w-full bg-slate-950/50 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          aria-hidden={!menuOpen}
          className={`absolute right-0 top-0 flex h-[100dvh] w-[85%] max-w-[400px] flex-col overflow-y-auto bg-white text-slate-900 shadow-2xl transition-transform duration-300 ease-in-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-slate-400">
              Navigation
            </span>

            <button
              type="button"
              aria-label="Close navigation menu"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer links */}
          <nav aria-label="Mobile navigation" className="flex-1 px-5 py-7">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Explore
            </p>

            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={
                    activeNavigationItem === item.label ? "page" : undefined
                  }
                  onClick={closeMenu}
                  className={drawerLinkClass(item.label)}
                >
                  <span
                    className={`h-6 w-1 rounded-full transition-colors ${
                      activeNavigationItem === item.label
                        ? "bg-blue-600"
                        : "bg-transparent group-hover:bg-blue-300"
                    }`}
                  />

                  {item.label}

                  <span className="ml-auto text-lg text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Mobile CTA */}
          <div className="border-t border-slate-200 bg-white p-6">
            <Link
              href="/contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Let&apos;s Talk
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
