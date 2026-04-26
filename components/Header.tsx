"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations, useLocale } from "next-intl";
import { Menu, X, Hammer } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const { user, logout, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="backdrop-blur-md text-white sticky top-0 z-50 shadow-md border-b border-white/10"
      style={{ backgroundColor: "rgba(164, 26, 16, 0.95)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 border-2 border-[#f5e8e0] rounded-full px-4 py-1 transition-colors hover:bg-[#f5e8e0]/10"
          >
            <Hammer className="w-5 h-5" style={{ color: "#f5e8e0" }} />
            <span className="text-xl font-playfair font-bold" style={{ color: "#f5e8e0" }}>
              Samsari
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href={`/${locale}/search`} className="hover:text-gold transition-colors">
              {t("findArtisans")}
            </Link>

            {user?.role === "artisan" && (
              <Link href={`/${locale}/artisan-dashboard`} className="hover:text-gold transition-colors">
                {t("dashboard")}
              </Link>
            )}

            {loading ? null : user ? (
              <div className="flex items-center gap-4">
                <Link href={`/${locale}/account`} className="text-sm text-sand hover:text-gold transition-colors">
                  {user.firstName} {user.lastName}
                </Link>
                <button onClick={logout} className="btn-glass-dark px-4 py-2 text-sm font-medium">
                  {t("logout")}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href={`/${locale}/login`} className="btn-glass px-4 py-2 text-sm font-medium text-white">
                  {t("login")}
                </Link>
                <Link href={`/${locale}/register`} className="btn-glass px-4 py-2 text-sm font-bold text-white">
                  {t("register")}
                </Link>
              </div>
            )}

            <LanguageSwitcher />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageSwitcher />
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden backdrop-blur-md border-t border-white/10 px-4 py-4 space-y-3" style={{ backgroundColor: "rgba(164, 26, 16, 0.98)" }}>
          <Link href={`/${locale}/search`} className="block hover:text-gold" onClick={() => setMobileOpen(false)}>
            {t("findArtisans")}
          </Link>

          {user?.role === "artisan" && (
            <Link href={`/${locale}/artisan-dashboard`} className="block hover:text-gold" onClick={() => setMobileOpen(false)}>
              {t("dashboard")}
            </Link>
          )}

          {loading ? null : user ? (
            <>
              <Link href={`/${locale}/account`} className="block text-sand hover:text-gold" onClick={() => setMobileOpen(false)}>
                {user.firstName} {user.lastName}
              </Link>
              <button onClick={() => { logout(); setMobileOpen(false); }} className="block text-terracotta hover:text-gold">
                {t("logout")}
              </button>
            </>
          ) : (
            <>
              <Link href={`/${locale}/login`} className="block text-sand" onClick={() => setMobileOpen(false)}>
                {t("login")}
              </Link>
              <Link href={`/${locale}/register`} className="block text-gold font-bold" onClick={() => setMobileOpen(false)}>
                {t("register")}
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}