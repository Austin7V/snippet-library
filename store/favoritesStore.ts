"use client";

import { create } from "zustand";

type FavoritesState = {
  favoriteIds: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
};

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],

  addFavorite: (id) =>
    set((state) => ({
      favoriteIds: state.favoriteIds.includes(id)
        ? state.favoriteIds
        : [...state.favoriteIds, id],
    })),

  removeFavorite: (id) =>
    set((state) => ({
      favoriteIds: state.favoriteIds.filter((favoriteId) => favoriteId !== id),
    })),

  toggleFavorite: (id) => {
    const isAlreadyFavorite = get().favoriteIds.includes(id);

    if (isAlreadyFavorite) {
      get().removeFavorite(id);
    } else {
      get().addFavorite(id);
    }
  },

  isFavorite: (id) => get().favoriteIds.includes(id),
}));
