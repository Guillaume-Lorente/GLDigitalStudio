interface ParallaxBandProps {
  image: string;
  title?: string;
  subtitle?: string;
  height?: string;
}

export default function ParallaxBand({
  image,
  title,
  subtitle,
  height = "h-32 md:h-40",
}: ParallaxBandProps) {
  return (
    <section className={`relative w-full ${height} overflow-hidden`}>
      {/* Image parallax */}
      <div
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Texte centré */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        {title && (
          <p className="text-xs md:text-sm font-medium text-white/90 tracking-wide uppercase">
            {title}
          </p>
        )}
        {subtitle && (
          <p className="mt-1 text-xs md:text-sm text-white/80">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}