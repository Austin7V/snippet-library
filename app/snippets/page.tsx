import Link from "next/link";
import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsPage() {
  const snippets = getAllSnippets();

  return (
    <main>
      <h2>All Snippets</h2>

      <ul>
        {snippets.map((snippet) => (
          <li key={snippet.id}>
            <Link href={`/snippets/${snippet.id}`}>
              <h3>{snippet.title}</h3>
            </Link>

            <p>
              <strong>Language:</strong> {snippet.language}
            </p>

            <p>{snippet.description}</p>

            <pre>
              <code>{snippet.code}</code>
            </pre>
          </li>
        ))}
      </ul>
    </main>
  );
}
