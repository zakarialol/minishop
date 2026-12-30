import { create } from "zustand";

interface favoiteStoreType {
  favorites: number[];
  toggleFavoriteBtn: (id: number) => void;
}

export const favoriteStore = create<favoiteStoreType>((set) => ({
  favorites: [],
  toggleFavoriteBtn: (id) => {
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((favoiteId) => favoiteId !== id)
        : [...state.favorites, id],
    }));
  },
}));
