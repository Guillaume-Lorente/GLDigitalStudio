import ParallaxBand from "../components/ParallaxBand";

export default function MentionsLegales() {
  return (
    <main className="bg-brand-bg">

      {/* HERO PARALLAX */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Mentions légales"
          subtitle="Informations obligatoires du site GL Digital Studio."
          height="h-full"
        />
      </div>

      {/* CONTENU */}
      <div className="max-w-screen-lg mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">

          {/* TITRE */}
          <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-8">
            Mentions légales
          </h1>

          <div className="space-y-10 text-brand-text-soft text-sm leading-relaxed">

            {/* EDITEUR */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Éditeur du site</h2>
              <p>
                <strong>Guillaume Lorente</strong><br />
                Entrepreneur individuel / Micro-entrepreneur<br />
                SIREN : 000 000 000 00000 (à compléter)<br />
                Adresse : (à compléter)<br />
                Email : <a href="mailto:contact@gldigitalstudio.fr" className="text-brand-primary hover:underline">contact@gldigitalstudio.fr</a>
              </p>
            </div>

            {/* DIRECTEUR DE PUBLICATION */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Directeur de la publication</h2>
              <p>
                Guillaume Lorente, en qualité de responsable de l’activité et du site.
              </p>
            </div>

            {/* HEBERGEUR */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Hébergement</h2>
              <p>
                Le site est hébergé par :<br />
                <strong>Vercel Inc.</strong><br />
                440 N Barranca Ave #4133,<br />
                Covina, CA 91723<br />
                Site : <a href="https://vercel.com/" target="_blank" className="text-brand-primary hover:underline">https://vercel.com</a>
              </p>
            </div>

            {/* PROPRIETE INTELLECTUELLE */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Propriété intellectuelle</h2>
              <p>
                L’ensemble du contenu du site (textes, images, illustrations, design, structure)
                est protégé par le droit d’auteur. Toute reproduction, modification ou diffusion
                sans autorisation est interdite.
              </p>
            </div>

            {/* DONNEES PERSONNELLES */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Données personnelles</h2>
              <p>
                Les informations envoyées via le formulaire de contact sont uniquement utilisées
                pour répondre aux messages. Aucune donnée n’est vendue ou transmise à des tiers.
                <br /><br />
                Vous pouvez demander la suppression de vos données en écrivant à : <a href="mailto:contact@gldigitalstudio.fr" className="text-brand-primary hover:underline">contact@gldigitalstudio.fr</a>
              </p>
            </div>

            {/* RESPONSABILITE */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Responsabilité</h2>
              <p>
                Malgré le soin apporté à la création du site, des erreurs peuvent subsister.
                Guillaume Lorente ne saurait être tenu responsable de l’utilisation faite des
                informations proposées sur le site ou de tout dommage direct ou indirect lié
                à son utilisation.
              </p>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}
