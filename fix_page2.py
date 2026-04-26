page_tsx = r'''import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("home");

  const categories = [
    { name: t("categories.plumbing"), icon: "🔧" },
    { name: t("categories.electricity"), icon: "⚡" },
    { name: t("categories.carpentry"), icon: "🪚" },
    { name: t("categories.masonry"), icon: "🧱" },
    { name: t("categories.painting"), icon: "🎨" },
    { name: t("categories.tiling"), icon: "🏠" },
    { name: t("categories.hvac"), icon: "❄️" },
    { name: t("categories.gardening"), icon: "🌿" },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative bg-deep-blue text-white py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=2000')] bg-cover bg-center" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6" style={{ color: "#f5e8e0" }}>
              {t("heroTitle")}
            </h1>
            <p className="text-xl text-sand/80 mb-10 max-w-2xl mx-auto">
              {t("heroSubtitle")}
            </p>
            <SearchBar />
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 bg-sand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-playfair font-bold text-dark text-center mb-12">
              {t("categoriesTitle")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 text-center cursor-pointer"
                >
                  <div className="text-4xl mb-3">{cat.icon}</div>
                  <h3 className="font-medium text-dark">{cat.name}</h3>
                </div>
              ))}
            </div>
        </section>

        {/* Trust */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-playfair font-bold text-dark mb-12">
              {t("trustTitle")}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.verified")}</h3>
                <p className="text-olive">{t("trust.verifiedDesc")}</p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.chat")}</h3>
                <p className="text-olive">{t("trust.chatDesc")}</p>
              </div>
              <div className="p-6">
                <div className="text-4xl mb-4">💳</div>
                <h3 className="font-playfair font-bold text-xl mb-2">{t("trust.payments")}</h3>
                <p className="text-olive">{t("trust.paymentsDesc")}</p>
              </div>
          </div>
        </section>
      </main>
    </>
  );
}
'''

with open(r'C:\Users\omarh\Desktop\samsari\app\[locale]\page.tsx', 'w', encoding='utf-8') as f:
    f.write(page_tsx)
print("page.tsx fixed")
