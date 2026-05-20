"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#kako-radi", label: "Kako radi" },
  { href: "#prednosti", label: "Prednosti" },
  { href: "#za-trgovine", label: "Za trgovine" },
  { href: "#pilot", label: "Pilot program" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink-950/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Glavna navigacija">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-white/70 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#pilot" className="btn-primary text-[13px]">
            Zatraži demo
            <ArrowRightIcon />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.03] text-white md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"} transition`}
        aria-hidden={!open}
      >
        <div className="border-t border-line bg-ink-950/95 backdrop-blur-xl">
          <div className="container-page py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobilna navigacija">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base text-white/80 transition hover:bg-white/[0.04] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#pilot"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              Zatraži demo
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
