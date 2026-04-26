"use client";

import { useState } from "react";
import Image from "next/image";

interface ProfileSectionProps {
  user: {
    id: string;
    firstName?: string;
    lastName?: string;
    email: string;
    phone?: string;
    avatarUrl?: string;
  };
  onUpdate: (data: { firstName?: string; lastName?: string; phone?: string; avatarUrl?: string }) => Promise<void>;
}

export default function ProfileSection({ user, onUpdate }: ProfileSectionProps) {
  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onUpdate({ firstName, lastName, phone, avatarUrl });
    setSaving(false);
    setEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-sand relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=200')] bg-cover bg-center" />
      <div className="relative z-10">
        <h3 className="text-xl font-playfair font-bold text-deep-blue mb-6">Mon profil</h3>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/30 mb-3 relative">
            {avatarUrl ? (
              <Image src={avatarUrl} alt="Avatar" fill className="object-cover" />
            ) : (
              <div className="w-full h-full bg-sand flex items-center justify-center text-3xl text-deep-blue font-playfair font-bold">
                {firstName?.[0] || ""}{lastName?.[0] || ""}
              </div>
            )}
          </div>
          {editing && (
            <input
              type="text"
              placeholder="URL de la photo"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="text-sm border border-sand rounded px-3 py-1 w-64 text-center text-olive"
            />
          )}
        </div>

        {/* Informations */}
        {editing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-olive">Prénom</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full p-2 border border-sand rounded focus:outline-none focus:border-terracotta"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-olive">Nom</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full p-2 border border-sand rounded focus:outline-none focus:border-terracotta"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-olive">Téléphone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2 border border-sand rounded focus:outline-none focus:border-terracotta"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn-glass px-4 py-2 text-sm font-medium"
              >
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="px-4 py-2 text-sm text-olive border border-sand rounded-lg hover:bg-sand transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-olive">Nom complet</span>
              <span className="font-medium text-dark">{firstName} {lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-olive">Email</span>
              <span className="font-medium text-dark">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-olive">Téléphone</span>
              <span className="font-medium text-dark">{phone || "—"}</span>
            </div>
            <button
              onClick={() => setEditing(true)}
              className="mt-4 btn-glass px-4 py-2 text-sm font-medium"
            >
              Modifier
            </button>
          </div>
        )}
      </div>
    </div>
  );
}