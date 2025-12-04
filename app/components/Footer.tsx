"use client";

import Link from "next/link";
import useParallax from "../hooks/useParallax";

export default function Footer() {
  // Parallax très léger pour le glow du fond
  const offset = useParallax(0.08); // effet discret

  return (
    <footer className="relative text-white overflow-hidden">
      {/* Fond global sombre */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

      {/* Glow + parallax derrière le contenu */}
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-80 w-[900px] rounded-full bg-gradient-to-r from-brand-primary/35 via-cyan-400/25 to-brand-primary/35 blur-3xl opacity-70 will-change-transform"
        style={{
          transform: `translate3d(-50%, ${offset * -1.2}px, 0)`,
        }}
      />

      {/* Layer glassmorphism par-dessus le fond */}
      <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-xl">
        {/* TOP */}
        <div className="max-w-screen-2xl mx-auto px-4 pt-12 pb-8 grid gap-10 md:grid-cols-4">
          {/* Colonne 1 - Branding */}
          <div>
            <h3 className="text-lg font-semibold mb-3">GL Digital Studio</h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Création de sites web, visibilité en ligne et accompagnement digital
              pour indépendants et petites entreprises.
            </p>
          </div>

          {/* Colonne 2 - Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase mb-3 tracking-[0.18em]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/60 hover:text-white transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/60 hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/offres" className="text-white/60 hover:text-white transition">
                  Offres
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="text-white/60 hover:text-white transition">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/60 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 - Services */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase mb-3 tracking-[0.18em]">
              Prestations
            </h4>
            <ul className="space-y-2 text-sm text-white/65">
              <li>Sites vitrines</li>
              <li>Refonte de site</li>
              <li>E-commerce</li>
              <li>Landing pages</li>
              <li>SEO &amp; visibilité</li>
              <li>Accompagnement digital</li>
            </ul>
          </div>

          {/* Colonne 4 - Contact */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase mb-3 tracking-[0.18em]">
              Me contacter
            </h4>
            <p className="text-white/65 text-sm mb-4">
              Une question, un projet, un besoin d&apos;accompagnement ?
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary text-white text-sm font-medium hover:bg-brand-accent transition shadow-[0_10px_25px_rgba(15,118,220,0.45)]"
            >
              Envoyer un message
              <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10">
          <div className="max-w-screen-2xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
            <p>
              © {new Date().getFullYear()} GL Digital Studio — Tous droits réservés.
            </p>
            <div className="flex gap-4">
              <Link
                href="/mentions-legales"
                className="hover:text-white/80 transition"
              >
                Mentions légales
              </Link>
              <Link
                href="/politique-confidentialite"
                className="hover:text-white/80 transition"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
