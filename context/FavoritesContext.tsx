// "use client";

// import { createContext, useContext, useState, useEffect } from "react";

// const FavoritesContext = createContext(null);

// export function FavoritesProvider({ children }) {
//   const [favorites, setFavorites] = useState<number[]>(() => {
//     if (typeof window !== "undefined") {
//       const saved = localStorage.getItem("favorites");
//       return saved ? JSON.parse(saved) : [];
//     }
//     return [];
//   });

//   useEffect(() => {
//     localStorage.setItem("favorites", JSON.stringify(favorites));
//   }, [favorites]);

//   return (
//     <FavoritesContext.Provider value={{ favorites, setFavorites }}>
//       {children}
//     </FavoritesContext.Provider>
//   );
// }

"use client";

import { createContext, useContext, useState, useEffect } from "react";

type FavoritesContextType = {
  favorites: number[];
  toggleFavorite: (id: number) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }
  return context;
}
