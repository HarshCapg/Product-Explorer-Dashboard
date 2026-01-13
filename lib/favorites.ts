const KEY = "favorites";

export function getFavorites(): number[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function toggleFavorite(id: number) {
  const favs = getFavorites();

  const updated = favs.includes(id)
    ? favs.filter((x) => x !== id)
    : [...favs, id];

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}
