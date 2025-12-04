import Link from "next/link";
import ParallaxBand from "../components/ParallaxBand";

export default function RealisationsPage() {
  return (
    <main className="bg-brand-bg">
      {/* SECTION 1 – INTRO + GRID PRINCIPALE */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-brand-text-soft mb-2">
                Réalisations
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
                Quelques exemples de types de projets.
              </h1>
              <p className="text-brand-text-soft max-w-2xl">
                Cette page a vocation à présenter des projets concrets : sites vitrines,
                sites d&apos;entreprise, pages de vente, accompagnements digitaux… Pour l&apos;instant,
                voici des exemples de formats de missions que je peux réaliser.
              </p>
            </div>
            <p className="text-xs text-brand-text-soft max-w-xs">
              Quand vous aurez des projets en ligne, on pourra détailler le contexte,
              les objectifs, la solution mise en place et les résultats obtenus.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            {/* Carte 1 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  Site vitrine
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Coach indépendant — site vitrine clair et rassurant
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Site de présentation pour un coach en reconversion professionnelle :
                présenter l&apos;approche, les offres et faciliter la prise de contact.
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Clarification du positionnement et des offres</li>
                <li>Pages simples : accueil, à propos, accompagnements, contact</li>
                <li>Formulaire de prise de rendez-vous</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : inspirer confiance et générer des demandes de rendez-vous qualifiées.
              </p>
            </article>

            {/* Carte 2 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  Site TPE
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Petite entreprise de services — site structuré
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Site pour une équipe d&apos;une dizaine de personnes proposant plusieurs
                prestations B2B, avec une volonté de crédibiliser l&apos;activité.
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Architecture de contenu pour plusieurs services</li>
                <li>Section &quot;Équipe&quot; et &quot;Références&quot;</li>
                <li>Formulaire de demande de devis</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : mieux expliquer les offres et générer des prises de contact qualifiées.
              </p>
            </article>

            {/* Carte 3 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  Landing page
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Page de vente pour une offre spécifique
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Landing page dédiée à une offre de formation ou d&apos;accompagnement,
                reliée à des campagnes (email, réseaux sociaux, Google Ads…).
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Storytelling autour de l&apos;offre</li>
                <li>Focus sur les bénéfices et les preuves</li>
                <li>Formulaire ou lien direct vers l&apos;inscription / paiement</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : maximiser la conversion sur une seule action (inscription, demande d&apos;infos…).
              </p>
            </article>

            {/* Carte 4 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  E-commerce
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Boutique en ligne simple pour un artisan
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Petite boutique pour vendre quelques produits phares, sans partir sur une
                usine à gaz difficile à maintenir.
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Présentation claire des produits principaux</li>
                <li>Parcours d&apos;achat simplifié</li>
                <li>Intégration d&apos;un moyen de paiement sécurisé</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : générer des ventes en ligne tout en restant gérable au quotidien.
              </p>
            </article>

            {/* Carte 5 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  Refonte
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Refonte d&apos;un site vieillissant
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Modernisation d&apos;un site déjà existant pour le rendre plus clair, plus moderne
                et plus adapté au mobile.
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Analyse de l&apos;ancien site et des points de blocage</li>
                <li>Nouvelle structure, nouveau design</li>
                <li>Migration vers une base technique plus solide</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : éviter de perdre des opportunités avec un site qui ne reflète plus la réalité.
              </p>
            </article>

            {/* Carte 6 */}
            <article className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center rounded-full bg-brand-primary-soft text-brand-primary text-[11px] font-medium px-3 py-1">
                  Accompagnement
                </span>
                <span className="text-[11px] text-brand-text-soft">
                  Exemple fictif
                </span>
              </div>
              <h2 className="font-semibold mb-1 text-brand-text">
                Accompagnement digital sur plusieurs mois
              </h2>
              <p className="text-brand-text-soft text-sm mb-3">
                Suivi régulier d&apos;une structure pour améliorer progressivement le site,
                la visibilité et la conversion, sans tout changer d&apos;un coup.
              </p>
              <ul className="list-disc list-inside text-xs text-brand-text-soft space-y-1 mb-3">
                <li>Petites évolutions régulières sur le site</li>
                <li>Améliorations basées sur les retours et les chiffres</li>
                <li>Points réguliers pour prioriser les actions</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft mt-auto">
                Objectif : construire une présence en ligne solide dans le temps.
              </p>
            </article>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 1 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Montrer le concret, pas uniquement la théorie"
        subtitle="Chaque réalisation raconte une histoire : contexte, objectifs, solution."
        height="h-36 md:h-44"
      />

      {/* SECTION 2 – COMMENT LES PROJETS SERONT PRÉSENTÉS */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
              Comment les projets seront présentés à terme.
            </h2>
            <p className="text-brand-text-soft max-w-2xl">
              L&apos;idée n&apos;est pas seulement de montrer des maquettes ou des captures d&apos;écran,
              mais de raconter ce qu&apos;il y avait derrière chaque projet : le contexte, les enjeux
              et ce que ça a changé pour le client.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4 text-sm">
            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Contexte</h3>
              <p className="text-brand-text-soft text-sm">
                Qui est le client, quelle est son activité, dans quelle situation il se trouvait
                avant le projet.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Objectifs</h3>
              <p className="text-brand-text-soft text-sm">
                Ce que le projet devait permettre : être plus clair, générer des demandes, lancer
                une nouvelle offre, etc.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Solution</h3>
              <p className="text-brand-text-soft text-sm">
                Les choix qui ont été faits : type de site, structure, fonctionnalités,
                accompagnement sur la visibilité…
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Résultats</h3>
              <p className="text-brand-text-soft text-sm">
                Ce que cela a changé concrètement : retours des clients, impact sur l&apos;image,
                premiers résultats visibles.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 2 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Vous pourriez être l'une des prochaines réalisations"
        subtitle="On commence par un échange simple sur votre besoin."
      />

      {/* SECTION 3 – CTA FINAL */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-brand-primary-soft rounded-2xl px-6 py-10 md:px-10 md:py-14 text-center animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
            Envie de voir votre projet apparaître ici&nbsp;?
          </h2>
          <p className="text-brand-text-soft max-w-xl mx-auto mb-6">
            Que vous ayez besoin d&apos;un site vitrine, d&apos;une refonte, d&apos;une landing page
            ou d&apos;un accompagnement dans la durée, on peut commencer par faire le point
            ensemble sur votre situation.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
          >
            Me parler de mon projet
          </Link>
        </section>
      </div>
    </main>
  );
}
