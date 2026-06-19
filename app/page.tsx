import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h2>Code Snippert Library</h2>
      <p>A simple app for storing and reading useful code snippets.</p>

      <Link href="/snippets">View all snippets</Link>
    </main>
  );
}
