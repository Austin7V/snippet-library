import Link from "next/link";
import { addSnippet } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

      <form action={addSnippet} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            type="text"
            placeholder="Example: React useState"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="language">Language</Label>
          <Input
            id="language"
            name="language"
            type="text"
            placeholder="Example: JavaScript"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            name="description"
            type="text"
            placeholder="Short explanation of the snippet"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="code">Code</Label>
          <textarea
            id="code"
            name="code"
            rows={10}
            required
            placeholder="Paste your code here..."
            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-40 w-full rounded-md border px-3 py-2 text-sm font-mono focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <Button type="submit">Create snippet</Button>
      </form>
    </main>
  );
}
