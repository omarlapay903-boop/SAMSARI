"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTranslations } from "next-intl";

export default function LoginPage() {
  const t = useTranslations("login");
  const router = useRouter();
  const { login } = useAuth();   // ⚠️ Pas de 'useState' ici

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      if (data.token) {
        router.push("/");
      } else {
        setError(data.error || "Identifiants incorrects");
      }
    } catch (err) {
      setError("Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sand">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-playfair font-bold text-deep-blue mb-6 text-center">
          {t("title")}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-olive">{t("email")}</label>
            <input
              type="email"
              className="w-full p-2 border border-sand rounded focus:outline-none focus:border-terracotta"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-olive">{t("password")}</label>
            <input
              type="password"
              className="w-full p-2 border border-sand rounded focus:outline-none focus:border-terracotta"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-terracotta text-white py-2 rounded hover:bg-deep-blue transition-colors disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Connexion..." : t("submit")}
          </button>
        </form>
      </div>
    </div>
  );
}