import Link from "next/link";
import ParallaxBand from "../components/ParallaxBand";

export default function OffresPage() {
  return (
    <main className="bg-brand-bg">
      {/* SECTION 1 – INTRO OFFRES */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-brand-text-soft mb-2">
                Offres
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
                Des formats clairs, adaptables à votre réalité.
              </h1>
              <p className="text-brand-text-soft max-w-2xl">
                L&apos;objectif : vous aider à vous projeter. Ces offres donnent un cadre
                et une base de travail, que l&apos;on adapte ensuite selon votre activité,
                vos priorités et votre budget.
              </p>
            </div>
            <p className="text-xs text-brand-text-soft max-w-xs">
              Pas de formule figée : on part d&apos;un cadre, puis on ajuste en fonction
              de ce qui est vraiment utile pour vous.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            {/* Offre 1 */}
            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <span className="inline-flex items-center self-start rounded-full bg-brand-primary-soft text-brand-primary text-xs font-medium px-3 py-1 mb-3">
                Pour se lancer
              </span>
              <h2 className="font-semibold mb-2 text-brand-text">Site vitrine indépendant</h2>
              <p className="text-brand-text-soft flex-1 mb-3">
                L&apos;essentiel pour présenter clairement qui vous êtes, ce que vous faites
                et comment vous contacter.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1 mb-4">
                <li>Site vitrine de quelques pages (accueil, services, contact…)</li>
                <li>Adapté au mobile et aux tablettes</li>
                <li>Formulaire de contact simple</li>
                <li>Base SEO intégrée (titres, balises principales)</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft">
                Idéal pour : freelances, coachs, consultants, professions libérales,
                petits artisans.
              </p>
            </div>

            {/* Offre 2 */}
            <div className="border-2 border-brand-primary rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <span className="inline-flex items-center self-start rounded-full bg-brand-primary text-white text-xs font-medium px-3 py-1 mb-3">
                Pour structurer
              </span>
              <h2 className="font-semibold mb-2 text-brand-text">Site TPE / petite entreprise</h2>
              <p className="text-brand-text-soft flex-1 mb-3">
                Un site plus complet pour présenter plusieurs services, une équipe, des
                réalisations, et apporter plus de profondeur à votre activité.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1 mb-4">
                <li>Architecture de contenu plus riche</li>
                <li>Pages dédiées à vos services / expertises</li>
                <li>Section réalisations, témoignages ou cas clients</li>
                <li>Possibilité d&apos;ajouter un blog ou une section ressources</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft">
                Idéal pour : petites entreprises, agences, structures avec plusieurs
                offres distinctes.
              </p>
            </div>

            {/* Offre 3 */}
            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <span className="inline-flex items-center self-start rounded-full bg-brand-primary-soft text-brand-primary text-xs font-medium px-3 py-1 mb-3">
                Pour booster
              </span>
              <h2 className="font-semibold mb-2 text-brand-text">Visibilité &amp; clients en ligne</h2>
              <p className="text-brand-text-soft flex-1 mb-3">
                Pour ceux qui ont déjà un site, mais qui souhaitent travailler la visibilité
                et la conversion sans repartir de zéro.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1 mb-4">
                <li>Audit de votre site existant</li>
                <li>Recommandations concrètes d&apos;amélioration</li>
                <li>Optimisation de certaines pages clés</li>
                <li>Création ou optimisation d&apos;une landing page</li>
              </ul>
              <p className="text-[11px] text-brand-text-soft">
                Idéal pour : structures qui ont un site mais peu de demandes ou de contacts.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <p className="text-brand-text-soft">
              Ces offres servent de point de départ. On ajuste ensuite selon votre activité,
              vos contraintes et vos priorités.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition shadow-sm"
            >
              Discuter de l&apos;offre adaptée
            </Link>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 1 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Des offres claires, mais jamais figées"
        subtitle="On adapte toujours au cas par cas."
        height="h-36 md:h-44"
      />

      {/* SECTION 2 – CE QUI EST INCLUS */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
              Ce qui est systématiquement inclus.
            </h2>
            <p className="text-brand-text-soft max-w-2xl">
              Au-delà du type de site ou de projet, certaines choses sont toujours présentes :
              vous n&apos;avez pas à vous en soucier, c&apos;est la base du travail.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 text-sm">
            <div className="border rounded-xl p-5 bg-brand-primary-soft/40">
              <h3 className="font-semibold mb-2 text-brand-text">Inclus dans chaque projet</h3>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Échange de départ pour comprendre votre activité</li>
                <li>Recommandations sur la structure du site</li>
                <li>Design adapté à votre image et à vos contenus</li>
                <li>Version responsive (ordinateur, tablette, mobile)</li>
                <li>Intégration de vos textes et visuels</li>
                <li>Base SEO (titres, métas, structure logique)</li>
                <li>Petites retouches après mise en ligne</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-2 text-brand-text">En option, selon vos besoins</h3>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Aide à la rédaction de certains contenus</li>
                <li>Accompagnement sur vos offres et vos messages</li>
                <li>Création de visuels ou de maquettes spécifiques</li>
                <li>Intégration d&apos;outils (réservation, prise de RDV, paiement…)</li>
                <li>Campagnes de visibilité simples (Google / réseaux sociaux)</li>
                <li>Accompagnement mensuel pour faire évoluer le site</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 2 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="On construit un projet à votre mesure"
        subtitle="Ni sous-dimensionné, ni surdimensionné."
      />

      {/* SECTION 3 – BUDGET & FAÇON DE TRAVAILLER */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                Et côté budget, comment ça se passe&nbsp;?
              </h2>
              <p className="text-brand-text-soft">
                Plutôt que d&apos;afficher des chiffres qui ne tiennent pas compte de votre réalité,
                je préfère échanger avec vous puis vous proposer une fourchette claire et transparente.
              </p>
            </div>
            <div className="text-sm text-brand-text-soft max-w-md">
              <p className="mb-2">
                Vous repartez au minimum avec :
              </p>
              <ul className="list-disc list-inside text-xs space-y-1">
                <li>Une idée du type d&apos;offre qui semble le plus adapté</li>
                <li>Un ordre de grandeur budgétaire</li>
                <li>Une vision de ce qu&apos;on peut faire dans un second temps</li>
              </ul>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Transparence</h3>
              <p className="text-brand-text-soft text-sm">
                On discute du budget dès le départ, pour être sûr de rester dans un cadre
                confortable pour vous.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Progressivité</h3>
              <p className="text-brand-text-soft text-sm">
                Si tout faire d&apos;un coup n&apos;est pas possible, on peut découper le projet
                en étapes successives.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Adaptation</h3>
              <p className="text-brand-text-soft text-sm">
                Chaque projet est différent : l&apos;important est d&apos;avoir un socle solide
                et de construire dessus au fil du temps.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <p className="text-brand-text-soft">
              Vous avez déjà un budget en tête ou aucune idée des montants&nbsp;? Dans les deux cas,
              on peut en parler simplement.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition shadow-sm"
            >
              Me parler de mon projet
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
