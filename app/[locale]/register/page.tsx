"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { AuthProvider } from "@/hooks/useAuth";
import { Eye, EyeOff, Hammer } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

function RegisterForm() {
  const t = useTranslations("register");
  const locale = useLocale();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "particulier",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      router.push(`/${locale}/login`);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-deep-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Hammer className="w-8 h-8 text-gold" />
            </div>
            <h1 className="text-2xl font-playfair font-bold text-dark">{t("title")}</h1>
            <p className="text-olive mt-1">{t("subtitle")}</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">{t("firstName")}</label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">{t("lastName")}</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1">{t("email")}</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1">{t("phone")}</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta"
                placeholder="+212..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1">{t("role")}</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta bg-white"
              >
                <option value="particulier">{t("homeowner")}</option>
                <option value="artisan">{t("artisan")}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1">{t("password")}</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-olive"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-2 rounded-md font-medium transition-colors disabled:opacity-50"
            >
              {loading ? "..." : t("submit")}
            </button>
          </form>

          <p className="text-center text-sm text-olive mt-6">
            {t("hasAccount")}{" "}
            <Link href={`/${locale}/login`} className="text-terracotta hover:underline font-medium">
              {t("login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <AuthProvider>
      <RegisterForm />
    </AuthProvider>
  );
}

