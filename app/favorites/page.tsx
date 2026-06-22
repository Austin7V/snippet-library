import Link from "next/link";
import FavoritesList from "@/components/FavoritesList";
import { Button } from "@/components/ui/button";

export default function FavoritesPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Favorite Snippets</h2>
          <p className="text-muted-foreground">
            Your saved snippets in one place.
          </p>
        </div>

        <Button variant="outline" asChild>
          <Link href="/snippets">Back to all snippets</Link>
        </Button>
      </div>

      <FavoritesList />
    </main>
  );
}
