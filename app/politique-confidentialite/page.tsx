import ParallaxBand from "../components/ParallaxBand";

export default function PolitiqueConfidentialite() {
  return (
    <main className="bg-brand-bg">

      {/* HERO PARALLAX */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Politique de confidentialité"
          subtitle="Comment vos données sont collectées et utilisées."
          height="h-full"
        />
      </div>

      {/* CONTENU */}
      <div className="max-w-screen-lg mx-auto px-4 py-16">
        <section className="bg-white rounded-2xl shadow-sm px-6 py-10 md:px-10 md:py-14 animate-fade-up">

          <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-8">
            Politique de confidentialité
          </h1>

          <div className="space-y-10 text-brand-text-soft text-sm leading-relaxed">

            {/* INTRO */}
            <div>
              <p>
                Cette politique de confidentialité explique comment le site GL Digital Studio collecte,
                utilise et protège vos données personnelles conformément au Règlement Général sur la Protection
                des Données (RGPD).
              </p>
            </div>

            {/* RESPONSABLE */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Responsable du traitement</h2>
              <p>
                <strong>Guillaume Lorente</strong><br />
                Entrepreneur individuel / Micro-entrepreneur<br />
                Adresse : (à compléter)<br />
                SIREN : (à compléter)<br />
                Email : <a href="mailto:contact@gldigitalstudio.fr" className="text-brand-primary hover:underline">contact@gldigitalstudio.fr</a>
              </p>
            </div>

            {/* DONNÉES COLLECTÉES */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Données collectées</h2>
              <p className="mb-2">Le site peut collecter les données suivantes&nbsp;:</p>

              <ul className="list-disc list-inside space-y-1">
                <li><strong>Données envoyées via le formulaire de contact :</strong> nom, email, message, type de demande.</li>
                <li><strong>Données techniques minimales :</strong> logs de serveur, adresse IP anonymisée, informations de navigation.</li>
              </ul>

              <p className="mt-3">
                Aucune donnée sensible n’est collectée.
              </p>
            </div>

            {/* FINALITÉS */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Finalités de la collecte</h2>
              <p>Les données collectées servent uniquement aux usages suivants :</p>

              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>répondre à vos messages et demandes de contact ;</li>
                <li>établir un devis ou échanger sur votre projet ;</li>
                <li>améliorer le fonctionnement et la sécurité du site.</li>
              </ul>

              <p className="mt-3">
                Vos données ne sont jamais cédées, louées ou vendues.
              </p>
            </div>

            {/* DURÉE */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Durée de conservation</h2>
              <p>
                Les messages envoyés via le formulaire peuvent être conservés jusqu’à <strong>24 mois</strong>
                pour assurer un suivi client ou commercial.
              </p>
            </div>

            {/* DROITS */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Vos droits</h2>
              <p>Conformément au RGPD, vous disposez des droits suivants :</p>

              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>Droit d’accès</li>
                <li>Droit de rectification</li>
                <li>Droit d’effacement</li>
                <li>Droit à la limitation du traitement</li>
                <li>Droit d’opposition</li>
              </ul>

              <p className="mt-3">
                Vous pouvez exercer vos droits en écrivant à :  
                <a href="mailto:contact@gldigitalstudio.fr" className="text-brand-primary hover:underline">
                  {" "}contact@gldigitalstudio.fr
                </a>
              </p>
            </div>

            {/* COOKIES */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Cookies & mesures d’audience</h2>
              <p>
                Le site GL Digital Studio utilise uniquement des cookies techniques nécessaires à son
                fonctionnement.  
                <br /><br />
                Aucun cookie publicitaire ou de tracking n’est déposé sans votre consentement.
              </p>
            </div>

            {/* SÉCURITÉ */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Sécurité des données</h2>
              <p>
                Les données sont stockées sur des serveurs sécurisés chez Vercel. Les communications
                entre vous et le site sont chiffrées (HTTPS / TLS).
              </p>
            </div>

            {/* MISE À JOUR */}
            <div>
              <h2 className="text-brand-text font-semibold text-lg mb-2">Mise à jour de cette politique</h2>
              <p>
                Cette politique de confidentialité peut être mise à jour en fonction de l’évolution du
                site ou de la réglementation.
              </p>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}
