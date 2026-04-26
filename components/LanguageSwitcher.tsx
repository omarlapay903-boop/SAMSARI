"use client";

import { useState, useEffect } from "react";
import { Globe, Check } from "lucide-react";

type LocaleCode = "en" | "fr" | "ar";

const languages: { code: LocaleCode; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇲🇦" },
];

function getLocaleFromUrl(): LocaleCode {
  if (typeof window === "undefined") return "fr";
  const match = window.location.pathname.match(/^\/(en|fr|ar)(?:\/|$)/);
  return (match?.[1] as LocaleCode) || "fr";
}

export default function LanguageSwitcher() {
  const [locale, setLocaleState] = useState<LocaleCode>("fr"); // valeur initiale fixe
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setLocaleState(getLocaleFromUrl());
    setMounted(true);
  }, []);

  function switchLanguage(nextLocale: LocaleCode) {
    if (!mounted) return;
    if (nextLocale === locale) {
      setOpen(false);
      return;
    }
    const currentPath = window.location.pathname;
    const localePrefix = `/${locale}`;
    let pathWithoutLocale = currentPath;
    if (currentPath.startsWith(localePrefix + "/")) {
      pathWithoutLocale = currentPath.slice(localePrefix.length);
    } else if (currentPath === localePrefix) {
      pathWithoutLocale = "/";
    }
    const newPath = `/${nextLocale}${pathWithoutLocale}` + window.location.search;
    window.location.href = newPath;
  }

  const current = languages.find((l) => l.code === locale) || languages[1];

  // Pour éviter un flash avant le montage, vous pouvez rendre un placeholder identique au serveur
  if (!mounted) {
    return (
      <button className="flex items-center gap-1.5 text-sm hover:text-gold transition-colors">
        <Globe className="w-4 h-4" />
        <span>🇫🇷</span>
        <span className="hidden sm:inline">Français</span>
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm hover:text-gold transition-colors"
      >
        <Globe className="w-4 h-4" />
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-xl border border-sand z-50 overflow-hidden">
            <div className="px-3 py-2 text-xs font-medium text-olive border-b border-sand">
              Language
            </div>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-sand transition-colors ${
                  locale === lang.code ? "text-deep-blue font-medium bg-sand/50" : "text-dark"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                </span>
                {locale === lang.code && <Check className="w-4 h-4 text-gold" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}