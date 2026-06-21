import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-8">
      <h2 className="text-3xl font-bold text-red-500">Code Snippet Library</h2>

      <p className="mt-4">
        A simple app for storing and reading useful code snippets.
      </p>

      <Link
        className="mt-4 inline-block text-blue-600 underline"
        href="/snippets"
      >
        View all snippets
      </Link>
    </main>
  );
}
