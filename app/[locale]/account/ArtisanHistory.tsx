import Link from "next/link";
import { MapPin } from "lucide-react";

interface Entry {
  id: string;
  artisanName: string;
  artisanId: string;
  category: string;
  city?: string;
  date: string;
  status: string;
  amount?: number;
}

interface Props {
  entries: Entry[];
}

export default function ArtisanHistory({ entries }: Props) {
  if (entries.length === 0) {
    return <div className="text-center py-10 text-olive">Aucun artisan contacté pour le moment.</div>;
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div key={entry.id} className="bg-white rounded-lg p-4 shadow-sm border border-sand">
          <div className="flex justify-between items-start">
            <div>
              <Link href={`/artisan/${entry.artisanId}`} className="font-bold text-deep-blue hover:text-terracotta">
                {entry.artisanName}
              </Link>
              <div className="text-sm text-olive">{entry.category}</div>
              {entry.city && (
                <div className="flex items-center gap-1 text-xs text-olive mt-1">
                  <MapPin className="w-3 h-3" /> {entry.city}
                </div>
              )}
            </div>
            <div className="text-right">
              <span className="text-sm font-medium bg-sand px-2 py-1 rounded-full">{entry.status}</span>
              {entry.amount && <div className="text-sm mt-1">{entry.amount} MAD</div>}
              <div className="text-xs text-olive mt-1">{new Date(entry.date).toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}