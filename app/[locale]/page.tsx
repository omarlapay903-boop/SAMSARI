import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import { getTranslations, getLocale } from "next-intl/server";
import Link from "next/link";

export default async function HomePage() {
  const t = await getTranslations();
  const locale = await getLocale();

  const categories = [
    {
      name: t("categories.zellige"),
      slug: "Zellige",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/aerial-view-exquisite-tile-work-morocco.jpg",
    },
    {
      name: t("categories.platre"),
      slug: "Plâtre sculpté",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/91c410adb60245f16cc825e37e6c1dce.jpg",
    },
    {
      name: t("categories.menuiserie"),
      slug: "Menuiserie bois",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/Mordant_DSC3828-1024x683.jpg",
    },
    {
      name: t("categories.ferronnerie"),
      slug: "Ferronnerie d'art",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/presentation-ferstyle-atelier.jpg",
    },
    {
      name: t("categories.tadelakt"),
      slug: "Tadelakt",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/tadelakt-la-maison-saint-gobain.jpg",
    },
    {
      name: t("categories.peinture"),
      slug: "Peinture traditionnelle",
      imageUrl: "https://69ed279a0e0199e8b4c0d2f9.imgix.net/pexels-nishantaneja-4172345.jpg",
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero avec votre image personnalisée */}
        <section
          className="relative bg-cover bg-center bg-no-repeat py-20 md:py-32 overflow-visible"
          style={{
            backgroundImage:
              "url('https://69ed279a0e0199e8b4c0d2f9.imgix.net/Gemini_Generated_Image_3czhcm3czhcm3czh.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h1
              className="text-4xl md:text-6xl font-playfair font-bold mb-6"
              style={{ color: "#f5e8e0" }}
            >
              {t("hero.title")}
            </h1>
            <p className="text-xl text-sand/80 mb-10 max-w-2xl mx-auto">
              {t("hero.subtitle")}
            </p>
            <SearchBar />
          </div>
        </section>

        {/* Catégories avec images de métiers – cartes retravaillées */}
        <section className="py-16 bg-sand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-playfair font-bold text-dark text-center mb-12">
              {t("categories.title")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${locale}/search?category=${encodeURIComponent(cat.slug)}`}
                  className="relative group overflow-hidden rounded-xl shadow-md h-48 bg-cover bg-center transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
                  style={{ backgroundImage: `url(${cat.imageUrl})` }}
                >
                  {/* Overlay sombre, s'éclaircit au survol */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Image floutée au survol */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      backgroundImage: `url(${cat.imageUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      filter: "blur(8px)",
                      zIndex: 0,
                    }}
                  />

                  {/* Conteneur centré avec glass effect */}
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <span
                      className="inline-block backdrop-blur-md bg-white/20 border border-white/30 rounded-xl px-5 py-2 text-white font-playfair text-xl font-bold shadow-lg
                      transition-all duration-300 group-hover:scale-110 group-hover:bg-white/40 group-hover:backdrop-blur-xl"
                    >
                      {cat.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trust (gardé avec icônes) */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-playfair font-bold text-dark mb-12">
              {t("trust.title")}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.verified")}</h3>
                <p className="text-olive">{t("trust.verifiedDesc")}</p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.secure")}</h3>
                <p className="text-olive">{t("trust.secureDesc")}</p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-4">🎧</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.support")}</h3>
                <p className="text-olive">{t("trust.supportDesc")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}