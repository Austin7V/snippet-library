import Link from "next/link";
import { getSnippetById } from "@/lib/services/snippetsService";
import FavoriteButton from "@/components/FavoriteButton";
import SnippetCodeEditor from "@/components/SnippetCodeEditor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SnippetDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function SnippetDetailPage({
  params,
}: SnippetDetailPageProps) {
  const { id } = await params;

  const snippet = await getSnippetById(id);

  if (!snippet) {
    return (
      <main className="mx-auto max-w-2xl space-y-6 p-8">
        <Card>
          <CardHeader>
            <CardTitle>Snippet not found</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              No snippet with this ID exists.
            </p>

            <Button asChild>
              <Link href="/snippets">Back to all snippets</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <Button variant="outline" asChild>
        <Link href="/snippets">Back to all snippets</Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <CardTitle className="text-3xl">{snippet.title}</CardTitle>

          <FavoriteButton snippetId={snippet.id} />
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground">
            <strong>Language:</strong> {snippet.language}
          </p>

          <p>{snippet.description}</p>

          <SnippetCodeEditor code={snippet.code} language={snippet.language} />
        </CardContent>
      </Card>
    </main>
  );
}
