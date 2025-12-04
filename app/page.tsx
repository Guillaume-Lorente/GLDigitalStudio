"use client";

import ParallaxBand from "./components/ParallaxBand";
import useParallax from "./hooks/useParallax";

export default function HomePage() {
    const offset = useParallax(0.3);
  return (
    <>
      {/* HERO FULL WIDTH */}
<section className="relative w-full h-[800px] flex items-center justify-start px-6 text-white overflow-hidden">
  
  {/* Background image avec parallax */}
  <div
    className="absolute inset-0 bg-cover bg-center will-change-transform"
    style={{
      backgroundImage: "url('/bg-hero.jpg')",
      transform: `translateY(${offset * 0.6}px)` // effet profondeur
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content avec léger décalage inverse */}
  <div
    className="relative z-10 max-w-3xl ml-4 md:ml-10 will-change-transform animate-fade-up"
    style={{
      transform: `translateY(${offset * -0.1}px)` // bouge beaucoup moins que le fond
    }}
  >
    <p className="text-sm uppercase tracking-wide text-brand-primary-soft mb-2">
      GL Digital Studio
    </p>

    <h1 className="text-3xl md:text-5xl font-bold mb-4">
      Sites web, visibilité, marketing &amp; accompagnement digital.
    </h1>

    <p className="text-brand-primary-soft mb-4">
      Je vous aide à passer d&apos;aucune présence en ligne à un site clair, professionnel et pensé pour attirer vos futurs clients.
    </p>

    <p className="text-brand-primary-soft mb-6">
      Indépendants, artisans, TPE, petites entreprises : construisons une présence en ligne simple, efficace et adaptée à votre réalité.
    </p>

    <div className="flex flex-wrap gap-3">
      <a
        href="/contact"
        className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-primary text-white text-sm font-medium hover:bg-brand-accent transition shadow-sm"
      >
        Parler de mon projet
      </a>

      <a
        href="/services"
        className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition"
      >
        Découvrir les services
      </a>
    </div>
  </div>
</section>


      {/* CONTENU CENTRAL */}
      <main className="bg-brand-bg">
        {/* SECTION 1 - CE QUE JE PEUX FAIRE */}
        <div className="max-w-screen-2xl mx-auto px-4 py-16">
          <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                  Ce que je peux faire pour vous
                </h2>
                <p className="text-brand-text-soft max-w-2xl">
                  GL Digital Studio vous accompagne sur l&apos;ensemble de votre présence en ligne :
                  création ou refonte de site, e-commerce, visibilité et accompagnement digital.
                </p>
              </div>
              <p className="text-xs uppercase tracking-wide text-brand-text-soft">
                Sites &amp; marketing pensés pour les indépendants et petites entreprises
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-semibold mb-1 text-brand-text">
                  Création &amp; refonte de sites web
                </h3>
                <p className="text-sm text-brand-text-soft mb-3">
                  Sites vitrines modernes ou refontes complètes pour valoriser votre activité
                  et donner une image professionnelle à vos clients.
                </p>
                <ul className="text-xs text-brand-text-soft space-y-1 list-disc list-inside">
                  <li>Site vitrine clair et structuré</li>
                  <li>Adapté mobile &amp; tablette</li>
                  <li>Contenus faciles à mettre à jour</li>
                </ul>
              </div>

              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-semibold mb-1 text-brand-text">
                  E-commerce &amp; pages de vente
                </h3>
                <p className="text-sm text-brand-text-soft mb-3">
                  Présenter et vendre vos produits ou services en ligne, sans usine à gaz.
                </p>
                <ul className="text-xs text-brand-text-soft space-y-1 list-disc list-inside">
                  <li>Boutiques simples à gérer</li>
                  <li>Intégration de paiement sécurisé</li>
                  <li>Pages de vente focalisées sur la conversion</li>
                </ul>
              </div>

              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-semibold mb-1 text-brand-text">
                  Visibilité &amp; marketing digital
                </h3>
                <p className="text-sm text-brand-text-soft mb-3">
                  Aider vos futurs clients à vous trouver, et comprendre ce que vous faites.
                </p>
                <ul className="text-xs text-brand-text-soft space-y-1 list-disc list-inside">
                  <li>SEO de base intégré dès la conception</li>
                  <li>Campagnes simples (Google / réseaux sociaux)</li>
                  <li>Suivi des résultats essentiels</li>
                </ul>
              </div>

              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-semibold mb-1 text-brand-text">
                  Accompagnement &amp; conseils
                </h3>
                <p className="text-sm text-brand-text-soft mb-3">
                  Vous n&apos;avez pas besoin d&apos;être à l&apos;aise avec le digital : je prends le temps
                  d&apos;expliquer et de vous guider.
                </p>
                <ul className="text-xs text-brand-text-soft space-y-1 list-disc list-inside">
                  <li>Aide à y voir clair dans vos priorités</li>
                  <li>Choix d&apos;outils adaptés à votre activité</li>
                  <li>Accompagnement après la mise en ligne</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* BANDEAU PARALLAX 1 - FULL WIDTH */}
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Sites web conçus pour être utiles"
          subtitle='Pas seulement "beaux", mais pensés pour votre activité.'
          height="h-36 md:h-44"
        />

        {/* SECTION 2 - OFFRES & PACKS */}
        <div className="max-w-screen-2xl mx-auto px-4 py-16">
          <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                  Des offres claires, adaptées aux petites structures
                </h2>
                <p className="text-brand-text-soft max-w-2xl">
                  L&apos;objectif : vous aider à vous projeter avec des formats simples,
                  tout en gardant la possibilité d&apos;adapter chaque projet à votre réalité.
                </p>
              </div>
              <p className="text-xs uppercase tracking-wide text-brand-text-soft">
                Indépendants · TPE · Commerçants
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 text-sm">
              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex items-center self-start rounded-full bg-brand-primary-soft text-brand-primary text-xs font-medium px-3 py-1 mb-3">
                  Pour se lancer
                </span>
                <h3 className="font-semibold mb-2 text-brand-text">Site vitrine indépendant</h3>
                <p className="text-brand-text-soft flex-1 mb-3">
                  L&apos;essentiel pour présenter votre activité, vos services et permettre
                  à vos clients de vous contacter facilement.
                </p>
                <p className="text-xs text-brand-text-soft">
                  Idéal pour : coachs, freelances, artisans, consultants.
                </p>
              </div>

              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex items-center self-start rounded-full bg-brand-primary-soft text-brand-primary text-xs font-medium px-3 py-1 mb-3">
                  Pour grandir
                </span>
                <h3 className="font-semibold mb-2 text-brand-text">Site TPE / petite entreprise</h3>
                <p className="text-brand-text-soft flex-1 mb-3">
                  Pour les structures avec plusieurs services, une équipe, et davantage de
                  contenus à mettre en avant.
                </p>
                <p className="text-xs text-brand-text-soft">
                  Structure évolutive, possibilité de blog et d&apos;espace ressources.
                </p>
              </div>

              <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex items-center self-start rounded-full bg-brand-primary-soft text-brand-primary text-xs font-medium px-3 py-1 mb-3">
                  Pour booster
                </span>
                <h3 className="font-semibold mb-2 text-brand-text">Visibilité &amp; clients en ligne</h3>
                <p className="text-brand-text-soft flex-1 mb-3">
                  Pour ceux qui ont déjà un site mais peu de résultats, avec un focus sur
                  la visibilité et l&apos;acquisition de clients.
                </p>
                <p className="text-xs text-brand-text-soft">
                  Audit, optimisation, landing page dédiée, campagnes simples.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="/offres"
                className="text-sm font-medium text-brand-primary hover:underline"
              >
                Voir plus de détails sur les offres
              </a>
              <span className="text-xs text-brand-text-soft">
                Chaque projet reste ajustable en fonction de vos besoins réels.
              </span>
            </div>
          </section>
        </div>

        {/* BANDEAU PARALLAX 2 */}
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Indépendants, TPE, petites équipes"
          subtitle="Une approche adaptée aux réalités du terrain."
        />

        {/* SECTION 3 - DIFFERENCIATION */}
        <div className="max-w-screen-2xl mx-auto px-4 py-16">
          <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                Développeur et marketeur, en une seule personne.
              </h2>
              <p className="text-brand-text-soft max-w-2xl">
                La plupart du temps, vous devez choisir entre une personne qui &quot;fait le site&quot;
                et une autre qui s&apos;occupe du marketing. Avec GL Digital Studio, vous avez un
                interlocuteur unique qui pense les deux ensemble.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 text-sm">
              <div className="border rounded-xl p-4 bg-brand-primary">
                <h3 className="font-semibold mb-2 text-white">Côté technique</h3>
                <ul className="list-disc list-inside text-white space-y-1">
                  <li>Développement moderne (Next.js, React…)</li>
                  <li>Sites rapides, adaptés au mobile</li>
                  <li>Intégration d&apos;outils utiles (formulaire, réservation, paiement…)</li>
                </ul>
              </div>

              <div className="border rounded-xl p-4 bg-white">
                <h3 className="font-semibold mb-2 text-brand-text">Côté marketing</h3>
                <ul className="list-disc list-inside text-brand-text-soft space-y-1">
                  <li>Clarification de vos offres et de vos messages</li>
                  <li>Visibilité (SEO de base, campagnes simples si besoin)</li>
                  <li>Réflexion sur la conversion : que doit faire le visiteur sur votre site ?</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* BANDEAU PARALLAX 3 */}
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Technique + marketing"
          subtitle="Un seul interlocuteur pour toute votre présence en ligne."
        />

        {/* SECTION 4 - PROCESS */}
        <div className="max-w-screen-2xl mx-auto px-4 py-16">
          <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                Comment ça se passe concrètement&nbsp;?
              </h2>
              <p className="text-brand-text-soft max-w-2xl">
                L&apos;idée est de garder les choses simples pour vous, tout en restant sérieux sur le fond.
                Chaque projet est différent, mais le déroulé reste clair.
              </p>
            </div>

            <ol className="grid gap-4 md:grid-cols-5 text-sm">
              <li className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="text-xs uppercase text-brand-text-soft">Étape 1</span>
                <h3 className="font-semibold text-brand-text">Premier échange</h3>
                <p className="text-brand-text-soft">
                  Vous expliquez votre activité, votre contexte et vos objectifs.
                </p>
              </li>

              <li className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="text-xs uppercase text-brand-text-soft">Étape 2</span>
                <h3 className="font-semibold text-brand-text">Proposition claire</h3>
                <p className="text-brand-text-soft">
                  Je vous propose une manière d&apos;avancer, avec périmètre et budget.
                </p>
              </li>

              <li className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="text-xs uppercase text-brand-text-soft">Étape 3</span>
                <h3 className="font-semibold text-brand-text">Conception &amp; création</h3>
                <p className="text-brand-text-soft">
                  Je conçois et développe votre site ou vos outils.
                </p>
              </li>

              <li className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="text-xs uppercase text-brand-text-soft">Étape 4</span>
                <h3 className="font-semibold text-brand-text">Mise en ligne</h3>
                <p className="text-brand-text-soft">
                  On met l&apos;ensemble en ligne et on vérifie que tout fonctionne.
                </p>
              </li>

              <li className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
                <span className="text-xs uppercase text-brand-text-soft">Étape 5</span>
                <h3 className="font-semibold text-brand-text">Suivi &amp; accompagnement</h3>
                <p className="text-brand-text-soft">
                  Je peux vous accompagner sur les évolutions et la visibilité.
                </p>
              </li>
            </ol>
          </section>
          </div>

        {/* BANDEAU PARALLAX 4 */}
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Un projet en tête ?"
          subtitle="On fait le point ensemble sur ce qui est vraiment prioritaire."
        />

        {/* CTA FINAL */}
        <div className="max-w-screen-2xl mx-auto px-4 py-16">
          <section className="bg-brand-primary-soft rounded-2xl px-6 py-8 md:px-10 md:py-10 text-center animate-fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
              On discute de votre projet&nbsp;?
            </h2>
            <p className="text-brand-text-soft max-w-2xl mx-auto mb-6">
              Que vous partiez de zéro ou que vous ayez déjà quelque chose en place,
              parlons de votre activité, de vos contraintes et de ce que vous aimeriez obtenir grâce au web.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
            >
              Envoyer un message
            </a>
          </section>
        </div>
      </main>
    </>
  );
}
