import ParallaxBand from "../components/ParallaxBand";

export default function AProposPage() {
  return (
    <main className="bg-brand-bg">

      {/* SECTION 1 – INTRO */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">
          <p className="text-xs uppercase tracking-[0.18em] text-brand-text-soft mb-3">
            À propos
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-brand-text mb-6">
            Développeur & marketeur : une vision à 360° du web.
          </h1>

          <p className="text-brand-text-soft max-w-3xl leading-relaxed">
            Je m&apos;appelle Guillaume, je suis à la fois développeur web full-stack et
            diplômé d&apos;un master en marketing digital.  
            <br /><br />
            Mon objectif : aider les indépendants et petites entreprises à avoir une présence
            en ligne professionnelle, claire et utile.  
            Pas besoin d&apos;être “à l&apos;aise avec le digital” : j&apos;explique, j&apos;accompagne,
            et je fais en sorte que ce soit simple pour vous.
          </p>
        </section>
      </div>

      {/* BANDEAU PARALLAX */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Une vision technique + marketing"
        subtitle="Pour créer des sites qui servent vraiment votre activité."
        height="h-36 md:h-44"
      />

      {/* SECTION 2 – MON APPROCHE */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4">
            Mon approche.
          </h2>

          <p className="text-brand-text-soft max-w-3xl mb-8">
            Je travaille avec une idée simple : un site doit être utile, clair et orienté
            vers vos objectifs. Pas juste “beau”, mais efficace.  
            Et surtout : adapté aux réalités des indépendants et petites structures.
          </p>

          <div className="grid gap-6 md:grid-cols-3 text-sm">
            <div className="border rounded-xl p-5 bg-white shadow-sm">
              <h3 className="font-semibold mb-2 text-brand-text">
                1. Comprendre votre activité
              </h3>
              <p className="text-brand-text-soft">
                Avant d&apos;écrire la moindre ligne de code, je cherche à comprendre votre métier,
                vos clients, vos offres et ce que vous voulez obtenir grâce au web.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white shadow-sm">
              <h3 className="font-semibold mb-2 text-brand-text">
                2. Clarifier et structurer
              </h3>
              <p className="text-brand-text-soft">
                On clarifie vos idées, vos messages et la structure la plus logique pour votre site :
                cela rend le projet plus simple et plus efficace.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white shadow-sm">
              <h3 className="font-semibold mb-2 text-brand-text">
                3. Concevoir & développer
              </h3>
              <p className="text-brand-text-soft">
                Je crée un site moderne, rapide, responsive, et pensé pour être évolutif.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 2 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Simplicité, clarté, efficacité"
        subtitle="Trois mots qui résument ma manière de travailler."
      />

      {/* SECTION 3 – POURQUOI TRAVAILLER AVEC MOI */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4">
            Pourquoi travailler avec moi&nbsp;?
          </h2>

          <div className="grid gap-6 md:grid-cols-2 text-sm">
            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-2 text-brand-text">
                Un interlocuteur unique
              </h3>
              <p className="text-brand-text-soft">
                Pas besoin de gérer un développeur, un designer et un marketeur : je maîtrise
                l&apos;ensemble de la chaîne, ce qui simplifie le projet et améliore la cohérence.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-2 text-brand-text">
                Une approche accessible
              </h3>
              <p className="text-brand-text-soft">
                Je vulgarise, j&apos;explique, je traduis : le but est que vous compreniez chaque étape,
                même si vous n&apos;êtes pas du tout “digital”.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-2 text-brand-text">
                Pas de jargon ni de survente
              </h3>
              <p className="text-brand-text-soft">
                Je propose des solutions adaptées à votre situation, sans pousser des options inutiles.
              </p>
            </div>

            <div className="border rounded-xl p-5 bg-white">
              <h3 className="font-semibold mb-2 text-brand-text">
                Technique + marketing
              </h3>
              <p className="text-brand-text-soft">
                Mon double profil permet de créer un site qui ne se contente pas d&apos;être joli,
                mais qui a une vraie utilité business.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* BANDEAU PARALLAX 3 */}
      <ParallaxBand
        image="/bg-hero.jpg"
        title="Envie de travailler ensemble ?"
        subtitle="Un simple message suffit pour démarrer."
      />

      {/* SECTION 4 – CTA FINAL */}
      <div className="max-w-screen-2xl mx-auto px-4 py-16">
        <section className="bg-brand-primary-soft rounded-2xl px-6 py-10 md:px-10 md:py-14 text-center animate-fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-3">
            Discutons de votre projet
          </h2>
          <p className="text-brand-text-soft max-w-xl mx-auto mb-6">
            Vous pouvez m&apos;envoyer un message avec votre contexte, vos questions ou simplement
            l&apos;envie d&apos;échanger. Je vous réponds rapidement.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
          >
            Me contacter
          </a>
        </section>
      </div>

    </main>
  );
}
