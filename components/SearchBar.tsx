"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Search, MapPin, ChevronDown, X } from "lucide-react";

// Grandes villes marocaines (ordre alphabétique)
const MOROCCAN_CITIES = [
  "Agadir", "Al Hoceima", "Azemmour", "Ben Guerir", "Beni Mellal",
  "Berkane", "Boujdour", "Casablanca", "Chefchaouen", "Dakhla",
  "El Jadida", "Errachidia", "Essaouira", "Fès", "Guelmim",
  "Ifrane", "Kénitra", "Khemisset", "Khouribga", "Laâyoune",
  "Larache", "Marrakech", "Meknès", "Mohammédia", "Nador",
  "Ouarzazate", "Oujda", "Rabat", "Safi", "Salé", "Settat",
  "Tanger", "Taza", "Tétouan", "Tiznit", "Zagora",
];

// Quartiers par ville (extensible)
const CITY_QUARTERS: Record<string, string[]> = {
  Agadir: [
    "Agadir Bay", "Annexe", "Charaf", "Cité Dakhla", "Founty",
    "Hay Mohammadi", "Ihchach", "Nouveau Talborjt", "Sonaba",
    "Talborjt", "Tikiouine", "Ville Nouvelle",
  ],
  Casablanca: [
    "Ain Chock", "Ain Diab", "Anfa", "Belvédère", "Bourgogne",
    "Californie", "Derb Ghalef", "El Hank", "Gauthier", "Habous",
    "Hay Hassani", "Maarif", "Mers Sultan", "Palmier", "Polo",
    "Roches Noires", "Sidi Bernoussi", "Sidi Moumen", "Sidi Othmane",
    "Ville Nouvelle",
  ],
  Fès: [
    "Ain Kadous", "Bab Ftouh", "Bab Khokha", "Bab Siffer", "Batha",
    "Ben Debbab", "Champ de course", "Dar Dbibegh", "Hay Moulay Rachid",
    "Medina", "Nouvelle Ville", "Quartier Industriel", "Saiss",
    "Zohour", "Zouagha",
  ],
  Marrakech: [
    "Amerchich", "Bab Ighli", "Bab Kechich", "Bab Nkob", "Daoudiate",
    "Gueliz", "Hivernage", "Issil", "Jemaa el-Fna", "La Palmeraie",
    "Mellah", "Mhamid", "Riad Laarouss", "Route de l'Ourika",
    "Route de Souihla", "Sidi Youssef Ben Ali", "Targa", "Ville Nouvelle",
  ],
  Rabat: [
    "Agdal", "Akkari", "Centre Ville", "Diour Jamaa", "El Manal",
    "Hay El Fath", "Hay El Kebir", "Hay Nahda", "Hay Riad",
    "Hay Takaddoum", "Hay Youssoufia", "Kamra", "Marassa",
    "Mechouar", "Ocean", "Riad", "Souissi", "Vieille Ville",
  ],
  Tanger: [
    "Aouama", "Bni Makada", "Charf", "Dar Baroud", "Gzenaya",
    "Iberia", "Ksar Kebir", "Mershan", "Mesnana", "Old Medina",
    "Oued Law", "Quartier Administratif", "Rmel", "Sidi Bouknadel",
    "Tanja Balia", "Ville Nouvelle", "Ziaten",
  ],
};

export default function SearchBar() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("search");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [quarter, setQuarter] = useState("");
  const [openCategories, setOpenCategories] = useState(false);
  const [openCities, setOpenCities] = useState(false);
  const [cityInputValue, setCityInputValue] = useState("");
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  const categories = [
    "Zellige",
    "Plâtre sculpté",
    "Menuiserie bois",
    "Ferronnerie d'art",
    "Tadelakt",
    "Peinture traditionnelle",
  ];

  // Filtrer les villes selon l'input
  const filteredCities = useMemo(() => {
    if (!cityInputValue.trim()) return MOROCCAN_CITIES;
    const query = cityInputValue.toLowerCase();
    return MOROCCAN_CITIES.filter((c) => c.toLowerCase().includes(query));
  }, [cityInputValue]);

  // Quartiers disponibles pour la ville sélectionnée
  const availableQuarters = useMemo(() => {
    if (!city) return [];
    return CITY_QUARTERS[city] || [];
  }, [city]);

  // Fermer les menus si on clique à l'extérieur
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setOpenCategories(false);
      }
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setOpenCities(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const searchedCity = city || cityInputValue.trim();
    if (category) params.set("category", category);
    if (searchedCity) params.set("city", searchedCity);
    if (quarter) params.set("quarter", quarter);
    router.push(`/${locale}/search?${params.toString()}`);
  };

  const selectedCategoryLabel = category || t("allCategories");
  const selectedCityLabel = quarter
    ? `${city} – ${quarter}`
    : city || t("placeholder");

  return (
    <form onSubmit={handleSearch} className="w-full max-w-3xl mx-auto animate-fade-in-delay-1">
      <div className="bg-white/20 backdrop-blur-lg rounded-lg shadow-lg p-2 flex flex-col sm:flex-row gap-2 border border-white/30">
        {/* Catégories (inchangé) */}
        <div className="flex-1 relative" ref={categoryDropdownRef}>
          <button
            type="button"
            onClick={() => setOpenCategories(!openCategories)}
            className="w-full flex items-center justify-between px-3 py-3 text-white bg-transparent border-b sm:border-b-0 sm:border-r border-white/20"
          >
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-sand" />
              <span>{selectedCategoryLabel}</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openCategories ? "rotate-180" : ""}`} />
          </button>
          {openCategories && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-md rounded-lg shadow-xl border border-white/40 z-50 max-h-56 overflow-y-auto animate-fade-in">
              <button
                type="button"
                onClick={() => { setCategory(""); setOpenCategories(false); }}
                className={`w-full text-left px-4 py-3 hover:bg-sand/50 transition-colors ${category === "" ? "text-terracotta font-semibold bg-sand/30" : "text-dark"}`}
              >
                {t("allCategories")}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setCategory(cat); setOpenCategories(false); }}
                  className={`w-full text-left px-4 py-3 hover:bg-sand/50 transition-colors ${category === cat ? "text-terracotta font-semibold bg-sand/30" : "text-dark"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ville / Quartiers (modifié) */}
        <div className="flex-1 relative" ref={cityDropdownRef}>
          <button
            type="button"
            onClick={() => setOpenCities(!openCities)}
            className="w-full flex items-center justify-between px-3 py-3 text-white bg-transparent"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sand" />
              <span className="truncate">{selectedCityLabel}</span>
            </div>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openCities ? "rotate-180" : ""}`} />
          </button>

          {openCities && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-md rounded-lg shadow-xl border border-white/40 z-50 overflow-hidden animate-fade-in">
              {city ? (
                /* Ville déjà sélectionnée → afficher uniquement les quartiers */
                <div>
                  <div className="flex items-center justify-between px-4 py-2 bg-sand/20 border-b border-sand/30">
                    <span className="text-sm font-medium text-olive">Quartiers de {city}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCity("");
                        setQuarter("");
                        setCityInputValue("");
                      }}
                      className="text-xs text-terracotta hover:underline flex items-center gap-1"
                    >
                      <X className="w-3 h-3" /> Changer
                    </button>
                  </div>
                  {availableQuarters.length === 0 ? (
                    <div className="px-4 py-3 text-sm text-olive">Aucun quartier répertorié</div>
                  ) : (
                    <div className="max-h-44 overflow-y-auto">
                      {availableQuarters.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => { setQuarter(q); setOpenCities(false); }}
                          className={`w-full text-left px-4 py-2.5 hover:bg-sand/50 transition-colors ${quarter === q ? "text-terracotta font-semibold bg-sand/30" : "text-dark"}`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Aucune ville sélectionnée → champ + liste des villes */
                <>
                  <div className="p-2 border-b border-sand/30">
                    <input
                      type="text"
                      placeholder="Rechercher une ville..."
                      value={cityInputValue}
                      onChange={(e) => setCityInputValue(e.target.value)}
                      className="w-full px-3 py-2 rounded border border-sand/50 text-dark placeholder-olive focus:outline-none focus:border-terracotta"
                      autoFocus
                    />
                  </div>
                  <div className="max-h-44 overflow-y-auto">
                    {filteredCities.length === 0 ? (
                      <div className="px-4 py-3 text-sm text-olive">Aucune ville trouvée</div>
                    ) : (
                      filteredCities.map((cityName) => (
                        <button
                          key={cityName}
                          type="button"
                          onClick={() => {
                            setCity(cityName);
                            setCityInputValue("");
                            setQuarter("");
                          }}
                          className={`w-full text-left px-4 py-2.5 hover:bg-sand/50 transition-colors ${city === cityName ? "text-terracotta font-semibold bg-sand/30" : "text-dark"}`}
                        >
                          {cityName}
                        </button>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Bouton Rechercher */}
        <button type="submit" className="btn-glass px-8 py-3 font-medium text-white">
          {t("button")}
        </button>
      </div>
    </form>
  );
}