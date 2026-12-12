"use client";

import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import profile from "../../data/profile";

const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#tech-stack", label: "Stack" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  /* ── Track which section is in view ── */
  useEffect(() => {
    const ids = ["home", "projects", "tech-stack", "about", "contact"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <nav style={{ height: "var(--nav-height)" }} className="mx-auto flex w-full items-center pl-6 pr-3 lg:px-[7%]">
        {/* Left: Logo */}
        <div className="flex flex-1 justify-start">
          <Link href="/#home" onClick={closeMobile} aria-label={profile.name} className="monogram">
            G<span>M</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <ul className="hidden items-center gap-2 lg:flex">
          {navLinks.map(({ href, label }) => {
            const id = href.replace("/#", "");
            const isActive = (pathname === "/projects" ? "projects" : activeSection) === id;

            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={closeMobile}
                  className={`px-4 py-2.5 uppercase tracking-[.18em] text-[11px] transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted hover:bg-surface hover:text-text"
                  }`}
                >
                  <span className="relative">
                    {label}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 right-0 h-px rounded-full bg-primary" />
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Actions */}
        <div className="flex flex-1 items-center justify-end gap-2 lg:gap-3">
          <ThemeToggle />
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer"
            className="hidden items-center gap-2 border border-primary/70 lg:flex px-4 py-3 text-[10px] uppercase tracking-[.18em] text-primary hover:bg-primary hover:text-background">
            Resume <FiDownload size={14} />
          </a>
          <div className="lg:hidden">
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex size-11 flex-col items-center justify-center gap-1 rounded-lg text-text transition-colors hover:bg-surface hover:text-text"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className={`h-0.5 w-6 rounded bg-current transition-all ${
                  mobileOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 rounded bg-current transition-all ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 rounded bg-current transition-all ${
                  mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="absolute max-h-[calc(100dvh-var(--nav-height)-1px)] w-full overflow-y-auto border-t border-border bg-background lg:hidden">
          <ul className="flex flex-col gap-1 px-6 pb-6 pt-3">
            {navLinks.map(({ href, label }) => {
              const id = href.replace("/#", "");
              const isActive = (pathname === "/projects" ? "projects" : activeSection) === id;

              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeMobile}
                    className={`block px-4 py-4 text-xs font-medium uppercase tracking-[.18em] transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted hover:bg-surface hover:text-text"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
            <li className="mt-2 border-t border-border pt-2">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="flex items-center justify-between px-4 py-4 text-xs uppercase tracking-[.18em] text-primary"
              >
                Resume <FiDownload size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
