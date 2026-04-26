"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import StarRating from "@/components/StarRating";
import ChatWindow from "@/components/ChatWindow";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { Artisan, Review } from "@/types";
import { MapPin, Award, Calendar, MessageCircle, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

function ArtisanProfileContent() {
  const t = useTranslations("artisan");
  const { id } = useParams();
  const { user } = useAuth();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const fetchArtisan = async () => {
      try {
        const res = await fetch("/api/artisans/" + id);
        const data = await res.json();
        if (data.artisan) {
          setArtisan(data.artisan);
          setReviews(data.reviews || []);
        }
      } catch (error) {
        console.error("Failed to load artisan", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchArtisan();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-terracotta" />
      </div>
    );
  }

  if (!artisan) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <p className="text-olive">{t("notFound")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 rounded-full bg-deep-blue flex items-center justify-center text-gold text-3xl font-playfair font-bold flex-shrink-0">
              {artisan.user.firstName[0]}
              {artisan.user.lastName[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-playfair font-bold text-dark">
                  {artisan.companyName || (artisan.user.firstName + " " + artisan.user.lastName)}
                </h1>
                {artisan.isVerified && <Award className="w-6 h-6 text-gold" />}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={artisan.avgRating} />
                <span className="text-sm text-olive">
                  {artisan.avgRating.toFixed(1)} ({artisan.totalReviews} {t("reviews")})
                </span>
              </div>
              <p className="text-olive mb-4">{artisan.description || t("noDescription")}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1 text-olive">
                  <Calendar className="w-4 h-4" />
                  <span>{artisan.yearsExperience} {t("yearsExperience")}</span>
                </div>
                <div className="flex items-center gap-1 text-olive">
                  <MapPin className="w-4 h-4" />
                  <span>{artisan.interventionZones.length} {t("interventionZones")}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {artisan.categories.map((cat) => (
                  <span key={cat.id} className="bg-sand text-deep-blue px-3 py-1 rounded-full text-sm">
                    {cat.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {user && user.id !== artisan.userId && (
            <div className="mt-6 pt-6 border-t border-sand">
              <button
                onClick={() => setChatOpen(!chatOpen)}
                className="flex items-center gap-2 bg-terracotta hover:bg-terracotta/90 text-white px-6 py-2 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {chatOpen ? t("closeChat") : t("contact")}
              </button>
            </div>
          )}
        </div>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-playfair font-bold text-dark mb-6">{t("reviewsTitle")}</h2>
          {reviews.length === 0 ? (
            <p className="text-olive">{t("noReviews")}</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-sand pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={review.rating} />
                    <span className="text-sm text-olive">
                      {review.reviewer.firstName} {review.reviewer.lastName}
                    </span>
                  </div>
                  {review.comment && <p className="text-dark">{review.comment}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {chatOpen && user && (
        <ChatWindow
          roomId={"artisan-" + artisan.userId}
          receiverId={artisan.userId}
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}

export default function ArtisanProfilePage() {
  return (
    <AuthProvider>
      <ArtisanProfileContent />
    </AuthProvider>
  );
}
