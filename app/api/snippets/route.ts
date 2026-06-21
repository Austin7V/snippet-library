import { createSnippet, getAllSnippets } from "@/lib/services/snippetsService";

export async function GET() {
  const snippets = await getAllSnippets();

  return Response.json(snippets);
}

export async function POST(request: Request) {
  const body = await request.json();

  const newSnippet = await createSnippet(
    body.title,
    body.language,
    body.description,
    body.code,
  );

  return Response.json(newSnippet, {
    status: 201,
  });
}
