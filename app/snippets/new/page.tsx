import Link from "next/link";
import NewSnippetForm from "@/components/NewSnippetForm";
import { Button } from "@/components/ui/button";

export default function NewSnippetPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Button variant="outline" asChild>
        <Link href="/snippets">Back to all snippets</Link>
      </Button>

      <div>
        <h2 className="text-3xl font-bold">Create a new snippet</h2>
        <p className="text-muted-foreground">
          Add a useful code snippet to your library.
        </p>
      </div>

      <NewSnippetForm />
    </main>
  );
}
