"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { useFavorites } from "@/context/FavoritesContext";
import { Heart } from "lucide-react";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.includes(product.id);

  return (
    <div className="bg-gray-900 rounded-lg p-4 hover:scale-105 transition">
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={300}
          className="h-48 w-full object-contain"
        />

        <h3 className="mt-2 text-sm font-semibold line-clamp-2">
          {product.title}
        </h3>

        <p className="text-gray-400 text-xs">{product.category}</p>
        <p className="font-bold mt-1">${product.price}</p>
      </Link>

      <button
        onClick={() => toggleFavorite(product.id)}
        className="mt-2"
        aria-label="Toggle favorite"
      >
        <Heart
          className={isFav ? "text-red-500 fill-red-500" : "text-gray-400"}
        />
      </button>
    </div>
  );
}
