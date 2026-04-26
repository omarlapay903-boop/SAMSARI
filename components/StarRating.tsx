"use client";

import { Star } from "lucide-react";

interface Props {
  rating: number;
  max?: number;
}

export default function StarRating({ rating, max = 5 }: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.round(rating)
              ? "text-gold fill-gold"
              : "text-gray-300 fill-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

