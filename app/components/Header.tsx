"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
      {/* HEADER */}
      <header
  className={`
    fixed top-0 left-0 w-full z-40
    bg-[#050505] ${scrolled ? "bg-opacity-95" : "bg-opacity-100"}
    border-b ${scrolled ? "border-white/20" : "border-white/10"}
    shadow-[0_8px_25px_-5px_rgba(0,0,0,0.6)]
    transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
  `}
>

        {/* RADIAL GRADIENT (comme le footer) */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/3 h-64 w-64 bg-brand-primary/30 blur-[90px]"></div>
          <div className="absolute top-10 right-1/4 h-40 w-40 bg-cyan-400/25 blur-[80px]"></div>
        </div>

        {/* CONTENT */}
        <div
  className={`
    max-w-screen-2xl mx-auto px-6 flex items-center justify-between
    transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
    ${scrolled ? "py-2" : "py-4"}
  `}
>

          {/* Logo */}
          <Link
  href="/"
  className={`
    font-semibold tracking-tight text-white hover:text-brand-primary transition
    ${scrolled ? "text-lg md:text-xl" : "text-xl md:text-2xl"}
  `}
>

            GL Digital Studio
          </Link>

          {/* NAVBAR DESKTOP */}
          <nav className="hidden md:flex items-center gap-10 text-[15px]">
            <Link
              href="/services"
              className="text-white/80 hover:text-white relative group transition"
            >
              Services
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link
              href="/offres"
              className="text-white/80 hover:text-white relative group transition"
            >
              Offres
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link
              href="/aboutme"
              className="text-white/80 hover:text-white relative group transition"
            >
              À propos
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-brand-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* CTA Desktop */}
          <Link
            href="/contact"
            className="
              hidden md:inline-flex px-5 py-2 rounded-full bg-brand-primary text-white
              text-sm font-medium shadow-[0_4px_14px_rgba(15,118,220,0.45)]
              hover:bg-brand-accent transition
            "
          >
            Contact
          </Link>

          {/* MENU BURGER MOBILE */}
          <button
            type="button"
            className="
              md:hidden inline-flex items-center justify-center p-2 rounded-full
              border border-white/30 text-white/80
              hover:text-white hover:border-white transition
            "
            onClick={() => setIsOpen(true)}
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* PANEL MOBILE (inchangé) */}
      {isOpen && (
        <>
          <div
            className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300 ${
              isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsOpen(false)}
          />

          <div
            className={`fixed inset-y-0 right-0 z-50 md:hidden flex transform transition-transform duration-300 ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="relative h-full w-72 max-w-[80%]">
              <div className="pointer-events-none absolute -left-32 bottom-10 h-64 w-64 bg-gradient-to-tr from-brand-primary/40 via-cyan-400/25 to-brand-primary/35 blur-3xl opacity-80" />

              <div className="relative h-full bg-gradient-to-b from-white/20 via-white/10 to-white/5 backdrop-blur-xl border-l border-white/15 shadow-[0_0_35px_rgba(0,0,0,0.6)] rounded-l-2xl flex flex-col">

                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                  <span className="text-xs font-semibold text-white/80 tracking-[0.18em] uppercase">
                    Menu
                  </span>
                  <button
                    type="button"
                    className="p-2 text-white/70 hover:text-white transition"
                    onClick={() => setIsOpen(false)}
                  >
                    ✕
                  </button>
                </div>

                <nav className="flex-1 flex flex-col gap-4 px-5 py-5 text-sm">
                  <Link
                    href="/services"
                    className="text-white/75 hover:text-white transition text-right"
                    onClick={() => setIsOpen(false)}
                  >
                    Services
                  </Link>
                  <Link
                    href="/offres"
                    className="text-white/75 hover:text-white transition text-right"
                    onClick={() => setIsOpen(false)}
                  >
                    Offres
                  </Link>
                  <Link
                    href="/realisations"
                    className="text-white/75 hover:text-white transition text-right"
                    onClick={() => setIsOpen(false)}
                  >
                    Réalisations
                  </Link>
                </nav>

                <div className="px-5 pb-6">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-primary text-white font-medium text-sm hover:bg-brand-accent transition shadow-[0_10px_25px_rgba(15,118,220,0.5)]"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
