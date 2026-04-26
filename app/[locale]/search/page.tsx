"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import ArtisanCard from "@/components/ArtisanCard";
import { AuthProvider } from "@/hooks/useAuth";
import { useTranslations, useLocale } from "next-intl";

function SearchResults() {
  const t = useTranslations("search");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const [artisans, setArtisans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryParam = searchParams.get("category") || "";
  const cityParam = searchParams.get("city") || "";

  const fetchArtisans = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (categoryParam) params.set("category", categoryParam);
      if (cityParam) params.set("city", cityParam);

      const res = await fetch(`/api/artisans?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Erreur serveur (${res.status})`);
      }
      const data = await res.json();
      const artisanList = Array.isArray(data) ? data : data.artisans || [];
      setArtisans(artisanList);
    } catch (err: any) {
      console.error("Fetch error:", err);
      setError(err.message || "Impossible de charger les artisans.");
    } finally {
      setLoading(false);
    }
  }, [categoryParam, cityParam]);

  useEffect(() => {
    fetchArtisans();
  }, [fetchArtisans]);

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-playfair font-bold text-dark mb-2">
          {t("title")}
        </h1>
        <p className="text-olive mb-8">
          {categoryParam && <span>{decodeURIComponent(categoryParam)}</span>}
          {categoryParam && cityParam && " — "}
          {cityParam && <span className="uppercase">{cityParam}</span>}
        </p>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-terracotta mx-auto"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">
            {error}
          </div>
        ) : artisans.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-olive text-lg">{t("noResults")}</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-olive mb-4">
              {artisans.length} {t("results")}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artisans.map((artisan, index) => (
                <ArtisanCard key={artisan.id ?? artisan.userId ?? index} artisan={artisan} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <AuthProvider>
      <Suspense
        fallback={
          <div className="min-h-screen bg-sand flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-terracotta"></div>
          </div>
        }
      >
        <SearchResults />
      </Suspense>
    </AuthProvider>
  );
}