"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavoritesStore } from "@/store/favoritesStore";

type FavoriteButtonProps = {
  snippetId: number;
};

export default function FavoriteButton({ snippetId }: FavoriteButtonProps) {
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const isFavorite = favoriteIds.includes(snippetId);

  return (
    <Button
      type="button"
      variant={isFavorite ? "default" : "outline"}
      onClick={() => toggleFavorite(snippetId)}
    >
      <Heart className="mr-2 h-4 w-4" />
      {isFavorite ? "Remove from favorites" : "Add to favorites"}
    </Button>
  );
}
