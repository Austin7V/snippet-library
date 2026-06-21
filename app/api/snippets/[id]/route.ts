import { getSnippetById } from "@/lib/services/snippetsService";

type SnippetApiRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: Request, { params }: SnippetApiRouteProps) {
  const { id } = await params;

  const snippet = await getSnippetById(id);

  if (!snippet) {
    return Response.json({ message: "Snippet not found" }, { status: 404 });
  }

  return Response.json(snippet);
}
