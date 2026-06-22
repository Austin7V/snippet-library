"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  favoriteIds: number[];
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
};

const favoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],

      addFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds
            : [...state.favoriteIds, id],
        })),

      removeFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.filter(
            (favoriteId) => favoriteId !== id,
          ),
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
    }),
    {
      name: "favorite-snippets",
      skipHydration: true,
    },
  ),
);

let hasRehydrated = false;

export function useFavoritesStore<T>(
  selector: (state: FavoritesState) => T,
): T {
  useEffect(() => {
    if (!hasRehydrated) {
      hasRehydrated = true;
      favoritesStore.persist.rehydrate();
    }
  }, []);

  return favoritesStore(selector);
}
