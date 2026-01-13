"use client";

import { Product } from "@/types/product";
import { useState } from "react";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import { getFavorites } from "@/lib/favorites";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showFavs, setShowFavs] = useState(false);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const favorites = getFavorites();

  const filtered = products.filter((p) => {
    const matchTitle = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    const matchFav = !showFavs || favorites.includes(p.id);

    return matchTitle && matchCategory && matchFav;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product Explorer</h1>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 w-full"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2"
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button className="border px-3" onClick={() => setShowFavs(!showFavs)}>
          {showFavs ? "Show All" : "Show Favorites"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="border p-4 rounded shadow block hover:shadow-lg"
          >
            <img src={p.image} className="h-40 w-full object-contain" />
            <h2 className="font-semibold mt-2">{p.title}</h2>
            <p className="text-sm text-gray-500">{p.category}</p>
            <p className="font-bold">₹ {p.price}</p>

            <div className="flex justify-end mt-2">
              <FavoriteButton id={p.id} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
