"use client";

import { useEffect, useState } from "react";
import { getFavorites, toggleFavorite } from "@/lib/favorites";

export default function FavoriteButton({ id }: { id: number }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(getFavorites().includes(id));
  }, [id]);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        toggleFavorite(id);
        setIsFav(!isFav);
      }}
      className="text-xl"
      aria-label="Toggle favorite"
    >
      {isFav ? "❤️" : "🤍"}
    </button>
  );
}
