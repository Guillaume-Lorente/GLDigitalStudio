"use client";

import { useState } from "react";
import ParallaxBand from "../components/ParallaxBand";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Ici on pourra brancher une API / Formspree / Resend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <main className="bg-brand-bg">
      {/* SECTION – INTRO */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">
          <p className="text-xs uppercase tracking-[0.18em] text-brand-text-soft mb-3">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            Parlons de votre projet.
          </h1>
          <p className="text-brand-text-soft max-w-2xl">
            Que vous partiez de zéro, que vous ayez besoin d’un site, d’une refonte ou simplement
            d’y voir plus clair sur votre présence en ligne, vous pouvez m’envoyer un message via
            ce formulaire. Je vous réponds rapidement.
          </p>
        </section>
      </div>

      {/* BANDEAU PARALLAX */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Un échange simple pour commencer"
        subtitle="Pas besoin d'avoir tout cadré : on clarifie ensemble."
        height="h-36 md:h-44"
      />

      {/* SECTION – FORMULAIRE */}
      <div className="max-w-screen-lg mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-6">
            Envoyer un message
          </h2>

          {submitted && (
            <div className="mb-6 p-4 rounded-lg bg-brand-primary-soft border border-brand-primary text-brand-primary text-sm">
              Votre message a bien été envoyé. Je reviens vers vous rapidement 👍
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            {/* Nom */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-brand-text">Nom</label>
              <input
                type="text"
                required
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
                placeholder="Votre nom"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-brand-text">Email</label>
              <input
                type="email"
                required
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
                placeholder="votre@email.com"
              />
            </div>

            {/* Entreprise */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-brand-text">Entreprise (optionnel)</label>
              <input
                type="text"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
                placeholder="Nom de votre entreprise"
              />
            </div>

            {/* Type de demande */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-brand-text">Vous avez besoin de&nbsp;?</label>
              <select
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
                required
              >
                <option value="">Sélectionner…</option>
                <option value="site">Créer un site</option>
                <option value="refonte">Refonte d’un site</option>
                <option value="visibilite">Visibilité / SEO</option>
                <option value="accompagnement">Accompagnement</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            {/* Message (full width) */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-medium text-brand-text">Message</label>
              <textarea
                required
                rows={6}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-brand-primary"
                placeholder="Parlez-moi de votre activité, de votre besoin ou de vos questions…"
              />
            </div>

            {/* Button */}
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
              >
                Envoyer le message
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* CTA FINAL */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-brand-primary-soft rounded-2xl px-6 py-10 md:px-10 md:py-14 text-center animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
            Vous préférez échanger rapidement&nbsp;?
          </h2>
          <p className="text-brand-text-soft max-w-xl mx-auto mb-6">
            Vous pouvez m’écrire directement si vous voulez poser une question rapide ou avoir un premier avis.
          </p>

          <a
            href="mailto:contact@gldigitalstudio.fr"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
          >
            contact@gldigitalstudio.fr
          </a>
        </section>
      </div>
    </main>
  );
}
