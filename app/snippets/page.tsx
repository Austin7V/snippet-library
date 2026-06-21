import Link from "next/link";
import SnippetFilter from "@/components/snippetFilter";
import { getAllSnippets } from "@/lib/services/snippetsService";
import { Button } from "@/components/ui/button";

export default async function SnippetsPage() {
  const snippets = await getAllSnippets();

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">All Snippets</h2>
          <p className="text-muted-foreground">
            Browse useful code snippets by language.
          </p>
        </div>

        <Button asChild>
          <Link href="/snippets/new">Create new snippet</Link>
        </Button>
      </div>

      <SnippetFilter snippets={snippets} />
    </main>
  );
}
