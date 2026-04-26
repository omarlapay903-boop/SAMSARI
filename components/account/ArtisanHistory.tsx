import Link from "next/link";
import { MapPin, Award } from "lucide-react";

interface HistoryEntry {
  id: string;
  artisanName: string;
  artisanId: string;
  category: string;
  city?: string;
  date: string;
  status: string; // "devis envoyé", "réservé", "terminé"
  amount?: number;
}

interface Props {
  entries: HistoryEntry[];
}

export default function ArtisanHistory({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-10 text-olive">
        Vous n'avez pas encore contacté d'artisan.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="bg-white rounded-lg p-4 shadow-sm border border-sand hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start">
            <div>
              <Link
                href={`/artisan/${entry.artisanId}`}
                className="font-playfair font-bold text-deep-blue hover:text-terracotta transition-colors"
              >
                {entry.artisanName}
              </Link>
              <div className="flex items-center gap-1 text-sm text-olive mt-1">
                <MapPin className="w-3 h-3" />
                <span>{entry.city || "Maroc"}</span>
              </div>
              <span className="inline-block mt-1 text-xs bg-sand text-deep-blue px-2 py-0.5 rounded-full">
                {entry.category}
              </span>
            </div>
            <div className="text-right">
              <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                entry.status === "terminé"
                  ? "bg-green-100 text-green-700"
                  : entry.status === "réservé"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-amber-100 text-amber-700"
              }`}>
                {entry.status}
              </span>
              {entry.amount && <div className="text-sm text-dark mt-1">{entry.amount} MAD</div>}
              <div className="text-xs text-olive mt-1">{new Date(entry.date).toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}