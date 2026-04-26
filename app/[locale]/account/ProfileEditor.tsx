"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Props {
  user: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
}

export default function ProfileEditor({ user }: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  // Charger le profil complet
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setPhone(data.user.phone || "");
          setAvatarUrl(data.user.avatarUrl || "");
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // ✅ Nouvelle version : lecture locale du fichier, sans API
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage("");

    const reader = new FileReader();

    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setAvatarUrl(dataUrl);
      setUploading(false);
      setMessage("Photo prête ! Enregistrez pour conserver.");
    };

    reader.onerror = () => {
      setUploading(false);
      setMessage("Erreur lors de la lecture du fichier.");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/auth/update-profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ firstName, lastName, phone, avatarUrl }),
      });
      if (res.ok) {
        setMessage("Profil mis à jour !");
        router.refresh();
      } else {
        const data = await res.json();
        setMessage(data.error || "Erreur");
      }
    } catch {
      setMessage("Erreur réseau");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 border border-sand flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-terracotta"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-sand">
      <h3 className="text-xl font-playfair font-bold text-deep-blue mb-6">
        Informations personnelles
      </h3>

      {/* Avatar */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/30 mb-3 relative cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          {avatarUrl ? (
            <Image src={avatarUrl} alt="Avatar" fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-sand flex items-center justify-center text-3xl text-deep-blue font-playfair font-bold">
              {firstName?.[0]}{lastName?.[0]}
            </div>
          )}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <span className="text-white text-xs">Modifier</span>
          </div>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-sm text-terracotta hover:underline mb-2"
          disabled={uploading}
        >
          {uploading ? "Lecture..." : "Choisir une photo"}
        </button>

        {/* Optionnel : vous pouvez toujours afficher l'URL si vous voulez coller un lien */}
        <input
          type="text"
          placeholder="Ou URL de la photo"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
          className="text-sm border border-sand rounded px-3 py-1 w-64 text-center text-olive"
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-olive">Prénom</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full p-2 border border-sand rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-olive">Nom</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full p-2 border border-sand rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-olive">Téléphone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-2 border border-sand rounded"
          />
        </div>
        <div className="text-sm text-olive">Email : {user.email}</div>
        {message && <p className="text-sm text-green-600">{message}</p>}
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-glass px-4 py-2 text-sm font-medium"
        >
          {saving ? "Enregistrement..." : "Enregistrer"}
        </button>
      </div>
    </div>
  );
}