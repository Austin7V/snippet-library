import { sql } from "@/lib/db";

export type Snippet = {
  id: number;
  title: string;
  language: string;
  description: string;
  code: string;
};

export async function getAllSnippets(): Promise<Snippet[]> {
  const snippets = await sql<Snippet[]>`
    SELECT id, title, language, description, code
    FROM snippets
    ORDER BY id ASC
  `;

  return snippets;
}

export async function getSnippetById(id: string): Promise<Snippet | null> {
  const snippets = await sql<Snippet[]>`
    SELECT id, title, language, description, code
    FROM snippets
    WHERE id = ${Number(id)}
  `;

  return snippets[0] || null;
}

export async function createSnippet(
  title: string,
  language: string,
  description: string,
  code: string,
): Promise<Snippet> {
  const snippets = await sql<Snippet[]>`
    INSERT INTO snippets (title, language, description, code)
    VALUES (${title}, ${language}, ${description}, ${code})
    RETURNING id, title, language, description, code
  `;

  return snippets[0];
}

export async function getSnippetsByIds(ids: number[]): Promise<Snippet[]> {
  if (ids.length === 0) {
    return [];
  }

  const snippets = await sql<Snippet[]>`
    SELECT id, title, language, description, code
    FROM snippets
    WHERE id = ANY(${ids})
    ORDER BY id ASC
  `;

  return snippets;
}
