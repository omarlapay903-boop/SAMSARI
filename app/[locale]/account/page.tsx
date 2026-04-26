'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Header from '@/components/Header';
import ProfileEditor from './ProfileEditor';
import ArtisanHistory from './ArtisanHistory';

interface HistoryEntry {
  id: string;
  artisanName: string;
  artisanId: string;
  category: string;
  city?: string;
  date: string;
  status: string;
  amount?: number;
}

export default function AccountPage() {
  const { user, loading: authLoading } = useAuth();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setHistoryLoading(false);
      return;
    }
    const token = localStorage.getItem('token');
    fetch('/api/account/history', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setHistory(data);
        else setHistory([]);
      })
      .catch(() => setHistory([]))
      .finally(() => setHistoryLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-terracotta"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Header />
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-deep-blue mb-4">Veuillez vous connecter</h2>
          <p className="text-olive">Accès réservé aux utilisateurs connectés.</p>
        </div>
      </>
    );
  }

  const userProfile = {
    id: user.id,
    email: user.email,
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    phone: '', // will be fetched inside ProfileEditor
    avatarUrl: '', // will be fetched inside ProfileEditor
  };

  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-playfair font-bold text-deep-blue mb-8">Mon Profil</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <ProfileEditor user={userProfile} />
          <div className="bg-white rounded-xl shadow-md p-6 border border-sand">
            <h3 className="text-xl font-playfair font-bold text-deep-blue mb-6">
              Historique des artisans
            </h3>
            {historyLoading ? (
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-terracotta mx-auto"></div>
              </div>
            ) : (
              <ArtisanHistory entries={history} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}