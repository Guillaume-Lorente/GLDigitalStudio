import ParallaxBand from "../components/ParallaxBand";

export default function ServicesPage() {
  return (
    <main className="bg-brand-bg">
      {/* SECTION 1 – INTRO SERVICES */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-brand-text-soft mb-2">
                Services
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
                Ce que je peux prendre en charge pour vous.
              </h1>
              <p className="text-brand-text-soft max-w-2xl">
                L&apos;idée : vous accompagner sur l&apos;ensemble de votre présence en ligne,
                sans vous perdre dans le jargon. Du site web jusqu&apos;à la visibilité, vous
                avez un interlocuteur unique.
              </p>
            </div>
            <p className="text-xs text-brand-text-soft max-w-xs">
              Indépendants, artisans, TPE, petites structures : des services pensés pour vos
              contraintes de temps, de budget et de clarté.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="border rounded-xl p-5 bg-brand-primary-soft/40">
              <h2 className="font-semibold mb-1 text-brand-text">
                Création &amp; refonte de sites web
              </h2>
              <p className="text-brand-text-soft mb-3">
                Sites vitrines modernes, refontes complètes ou mise à niveau d&apos;un site
                existant qui ne vous ressemble plus.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Site vitrine clair, structuré et rassurant</li>
                <li>Refonte complète à partir d&apos;un site existant</li>
                <li>Migration vers une solution plus moderne</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h2 className="font-semibold mb-1 text-brand-text">
                E-commerce &amp; pages de vente
              </h2>
              <p className="text-brand-text-soft mb-3">
                Vendre vos produits ou services en ligne, avec des parcours simples, compréhensibles
                pour vos clients comme pour vous.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Boutiques en ligne simples à gérer</li>
                <li>Pages de vente dédiées à une offre précise</li>
                <li>Intégration de paiement sécurisé</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h2 className="font-semibold mb-1 text-brand-text">
                Pages spécifiques &amp; mini-sites
              </h2>
              <p className="text-brand-text-soft mb-3">
                Parfois, un site complet n&apos;est pas nécessaire : une seule page bien pensée
                peut suffire.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Landing pages pour une offre ou un événement</li>
                <li>Mini-site pour une formation, un produit, un lieu</li>
                <li>Pages d&apos;inscription, de réservation, de prise de rendez-vous</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 1 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Des services pensés pour le concret"
        subtitle="On garde ce qui est vraiment utile à votre activité."
        height="h-36 md:h-44"
      />

      {/* SECTION 2 – VISIBILITÉ & MARKETING */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
              Visibilité &amp; marketing digital.
            </h2>
            <p className="text-brand-text-soft max-w-2xl">
              Avoir un site, c&apos;est une base. Mais pour qu&apos;il serve vraiment à quelque chose,
              il faut qu&apos;il soit vu, compris, et qu&apos;il donne envie d&apos;agir.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 text-sm">
            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <h3 className="font-semibold mb-1 text-brand-text">SEO &amp; contenu</h3>
              <p className="text-brand-text-soft mb-3">
                Travailler les bases pour que vos futurs clients puissent vous trouver et
                comprendre rapidement ce que vous faites.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Structure des pages pensée pour le référencement</li>
                <li>Optimisation des textes déjà existants</li>
                <li>Suggestions de contenus à créer dans le temps</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <h3 className="font-semibold mb-1 text-brand-text">Campagnes &amp; acquisition</h3>
              <p className="text-brand-text-soft mb-3">
                Mettre en place des actions simples pour attirer des visiteurs qualifiés
                sur votre site.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Pages de destination pour vos campagnes</li>
                <li>Accompagnement sur des campagnes simples (Google, réseaux sociaux)</li>
                <li>Mise en place d&apos;un suivi des résultats essentiels</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <h3 className="font-semibold mb-1 text-brand-text">Parcours &amp; conversion</h3>
              <p className="text-brand-text-soft mb-3">
                Aider vos visiteurs à passer d&apos;un simple clic à une vraie prise de contact
                ou une demande de devis.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Clarification des appels à l&apos;action</li>
                <li>Optimisation des formulaires et tunnels simples</li>
                <li>Idées concrètes pour mieux qualifier vos demandes</li>
              </ul>
            </div>

            <div className="border rounded-xl p-5 bg-white flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <h3 className="font-semibold mb-1 text-brand-text">Accompagnement continu</h3>
              <p className="text-brand-text-soft mb-3">
                Une fois le site en ligne, je peux rester à vos côtés pour l&apos;animer et
                l&apos;améliorer dans le temps.
              </p>
              <ul className="list-disc list-inside text-brand-text-soft text-xs space-y-1">
                <li>Petites évolutions régulières du site</li>
                <li>Suivi des performances de base</li>
                <li>Point régulier pour ajuster les priorités</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 2 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Un seul interlocuteur, du site au marketing"
        subtitle="Technique et stratégie avancent ensemble."
      />

      {/* SECTION 3 – ACCOMPAGNEMENT & FAÇON DE TRAVAILLER */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-8 md:px-10 md:py-10 animate-fade-up">
          <div className="mb-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-2">
                Un accompagnement pensé pour les petites structures.
              </h2>
              <p className="text-brand-text-soft">
                Pas de jargon inutile, pas de solution surdimensionnée : on avance étape par étape,
                avec un cadre clair et des actions concrètes.
              </p>
            </div>
            <div className="text-sm text-brand-text-soft max-w-md">
              <p>
                L&apos;objectif : que vous compreniez ce que l&apos;on met en place,
                pourquoi on le fait, et ce que ça peut réellement changer pour votre activité.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Échange &amp; clarification</h3>
              <p className="text-brand-text-soft text-sm">
                On commence par parler de votre activité, de vos contraintes, de vos envies.
                L&apos;idée est d&apos;y voir clair avant de foncer.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Priorisation</h3>
              <p className="text-brand-text-soft text-sm">
                On choisit ensemble ce qui est prioritaire : site, refonte, visibilité, ou
                simplement clarifier votre offre et vos messages.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-1 text-brand-text">Mise en œuvre &amp; suivi</h3>
              <p className="text-brand-text-soft text-sm">
                Je m&apos;occupe de la partie technique, vous gardez la main sur les décisions.
                Et une fois en ligne, on s&apos;assure que tout sert vraiment vos objectifs.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <p className="text-brand-text-soft">
              Vous ne savez pas exactement de quels services vous avez besoin&nbsp;?
              <span className="hidden sm:inline"> On peut en discuter simplement.</span>
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-brand-primary text-white font-medium hover:bg-brand-accent transition shadow-sm"
            >
              Me parler de mon projet
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
