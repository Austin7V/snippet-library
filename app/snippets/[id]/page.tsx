import Link from "next/link";
import { getSnippetById } from "@/lib/services/snippetsService";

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
      <main>
        <h2>Snippet not found</h2>

        <p>No snippet with this ID exists.</p>

        <Link href="/snippets">Back to all snippets</Link>
      </main>
    );
  }

  return (
    <main>
      <Link href="/snippets">Back to all snippets</Link>
      <h2>{snippet.title}</h2>
      <p>
        <strong>Language:</strong> {snippet.language}
      </p>
      <p>{snippet.description}</p>
      <pre>
        <code>{snippet.code}</code>
      </pre>
    </main>
  );
}
