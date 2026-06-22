"use client";

import { useEffect } from "react";
import { useFavoritesStore } from "@/store/favoritesStore";

let hasRehydrated = false;

export default function FavoritesHydration() {
  useEffect(() => {
    if (!hasRehydrated) {
      hasRehydrated = true;
      useFavoritesStore.persist.rehydrate();
    }
  }, []);

  return null;
}
