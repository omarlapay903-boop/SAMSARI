"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { DollarSign, Star, Calendar, ClipboardList, TrendingUp } from "lucide-react";

function DashboardContent() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [stats, setStats] = useState({
    earnings: 0,
    bookings: 0,
    rating: 0,
    requests: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }
    if (!loading && user?.role !== "artisan") {
      router.push("/");
    }
  }, [user, loading, router]);

  useEffect(() => {
    // In a real app, fetch stats from API
    setStats({
      earnings: 12500,
      bookings: 24,
      rating: 4.8,
      requests: 12,
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <p className="text-olive">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-playfair font-bold text-dark mb-8">
          Artisan Dashboard
        </h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-terracotta" />
              </div>
              <p className="text-sm text-olive">Total Earnings</p>
            </div>
            <p className="text-2xl font-bold text-dark">{stats.earnings} MAD</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-deep-blue/10 rounded-full flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-deep-blue" />
              </div>
              <p className="text-sm text-olive">Total Bookings</p>
            </div>
            <p className="text-2xl font-bold text-dark">{stats.bookings}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-gold" />
              </div>
              <p className="text-sm text-olive">Avg Rating</p>
            </div>
            <p className="text-2xl font-bold text-dark">{stats.rating}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-olive/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-olive" />
              </div>
              <p className="text-sm text-olive">New Requests</p>
            </div>
            <p className="text-2xl font-bold text-dark">{stats.requests}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-playfair font-bold text-dark mb-4">
              Upcoming Bookings
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-sand rounded-md">
                <Calendar className="w-5 h-5 text-terracotta" />
                <div>
                  <p className="text-sm font-medium text-dark">Plumbing Repair</p>
                  <p className="text-xs text-olive">Dec 15, 2024 - Casablanca</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-sand rounded-md">
                <Calendar className="w-5 h-5 text-terracotta" />
                <div>
                  <p className="text-sm font-medium text-dark">Electrical Work</p>
                  <p className="text-xs text-olive">Dec 18, 2024 - Rabat</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-playfair font-bold text-dark mb-4">
              Recent Reviews
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-sand rounded-md">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= 5 ? "text-gold fill-gold" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-dark">
                  "Excellent work, very professional!"
                </p>
                <p className="text-xs text-olive mt-1">- Ahmed M.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArtisanDashboardPage() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  );
}

