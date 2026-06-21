import Link from "next/link";
import SnippetFilter from "@/components/snippetFilter";
import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsPage() {
  const snippets = getAllSnippets();

  return (
    <main>
      <h2>All Snippets</h2>

      <p>
        <Link href="/snippets/new">Create new snippet</Link>
      </p>

      <SnippetFilter snippets={snippets} />
    </main>
  );
}
