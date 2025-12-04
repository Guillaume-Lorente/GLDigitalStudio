import Link from "next/link";
import ParallaxBand from "./components/ParallaxBand";

export default function NotFound() {
  return (
    <main className="bg-brand-bg">

      {/* HERO PARALLAX */}
      <div className="relative w-full h-[55vh] md:h-[65vh] overflow-hidden">
        <ParallaxBand
          image="/bg-hero.jpg"
          title="Page introuvable"
          subtitle="Il semble que vous soyez arrivé au mauvais endroit."
          height="h-full"
        />
      </div>

      {/* CONTENU CENTRAL */}
      <div className="max-w-screen-md mx-auto px-4 py-16 text-center animate-fade-up">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
          Oups… cette page n’existe pas.
        </h1>

        <p className="text-brand-text-soft max-w-xl mx-auto mb-8">
          Il est possible que l’adresse soit incorrecte, ou que la page ait été déplacée.
          Vous pouvez revenir à l’accueil pour continuer votre navigation.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-primary text-white text-sm md:text-base font-medium hover:bg-brand-accent transition shadow-sm"
        >
          Retour à l’accueil
        </Link>
      </div>

    </main>
  );
}
