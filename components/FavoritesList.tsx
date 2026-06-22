"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getFavoriteSnippets } from "@/app/actions";
import type { Snippet } from "@/lib/services/snippetsService";
import { useFavoritesStore } from "@/store/favoritesStore";
import FavoriteButton from "@/components/FavoriteButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FavoritesList() {
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadFavoriteSnippets() {
      setIsLoading(true);

      const favoriteSnippets = await getFavoriteSnippets(favoriteIds);

      setSnippets(favoriteSnippets);
      setIsLoading(false);
    }

    loadFavoriteSnippets();
  }, [favoriteIds]);

  if (isLoading) {
    return <p className="text-muted-foreground">Loading favorites...</p>;
  }

  if (favoriteIds.length === 0) {
    return <p className="text-muted-foreground">No favorite snippets yet.</p>;
  }

  return (
    <ul className="grid gap-4">
      {snippets.map((snippet) => (
        <li key={snippet.id}>
          <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <CardTitle>
                <Link href={`/snippets/${snippet.id}`}>{snippet.title}</Link>
              </CardTitle>

              <FavoriteButton snippetId={snippet.id} />
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Language:</strong> {snippet.language}
              </p>

              <p>{snippet.description}</p>

              <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
                <code>{snippet.code}</code>
              </pre>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
