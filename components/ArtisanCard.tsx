"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import { MapPin, Award } from "lucide-react";

const ARTISAN_BG = "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800&q=80";

interface Artisan {
  id?: string;
  userId?: string;
  user?: {
    firstName?: string;
    lastName?: string;
    avatarUrl?: string;
  };
  name?: string;
  company?: string;
  companyName?: string;
  categories?: string[];
  avgRating?: number;
  totalReviews?: number;
  isVerified?: boolean;
  verified?: boolean;
  interventionZones?: any[];
}

interface Props {
  artisan: Artisan;
}

export default function ArtisanCard({ artisan }: Props) {
  const locale = useLocale();

  // Identifiant unique
  const userId = artisan.userId || artisan.id || "unknown";

  // Prénom / Nom (priorité à l'objet user, sinon on découpe le champ name)
  const firstName = artisan.user?.firstName || artisan.name?.split(" ")[0] || "";
  const lastName = artisan.user?.lastName || artisan.name?.split(" ")[1] || "";

  // Avatar
  const avatarUrl = artisan.user?.avatarUrl;

  // Vérification (support des deux formes)
  const verified = artisan.isVerified ?? artisan.verified ?? false;

  // Nom de société ou fallback
  const companyName = artisan.companyName || artisan.company || `${firstName} ${lastName}`;

  // Catégories
  const categories: string[] = artisan.categories || [];

  return (
    <Link href={`/${locale}/artisan/${userId}`}>
      <div className="relative overflow-hidden bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 p-6 border border-sand group">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity"
          style={{ backgroundImage: `url(${ARTISAN_BG})` }}
        />
        <div className="relative z-10 flex items-start gap-4">
          {avatarUrl ? (
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 relative border-2 border-gold/30">
              <Image
                src={avatarUrl}
                alt={`${firstName} ${lastName}`}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-deep-blue flex items-center justify-center text-gold text-xl font-playfair font-bold flex-shrink-0 border-2 border-gold/30">
              {firstName?.[0] || ""}
              {lastName?.[0] || ""}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-playfair font-bold text-lg text-deep-blue truncate">
                {companyName}
              </h3>
              {verified && <Award className="w-5 h-5 text-gold flex-shrink-0" />}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-500">★</span>
              <span className="text-sm font-semibold">{(artisan.avgRating || 0).toFixed(1)}</span>
              <span className="text-sm text-olive">({artisan.totalReviews || 0})</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="text-xs bg-sand text-deep-blue px-2 py-1 rounded-full border border-terracotta/20"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-olive">
              <MapPin className="w-4 h-4" />
              <span>
                {artisan.interventionZones?.length
                  ? `${artisan.interventionZones.length} zones`
                  : "Maroc"}
              </span>
            </div>
            <button className="mt-3 btn-glass px-4 py-1.5 text-xs font-medium">
              Voir le profil
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}