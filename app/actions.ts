"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSnippet,
  getSnippetsByIds,
} from "@/lib/services/snippetsService";

export async function addSnippet(formData: FormData) {
  const title = formData.get("title") as string;
  const language = formData.get("language") as string;
  const description = formData.get("description") as string;
  const code = formData.get("code") as string;

  await createSnippet(title, language, description, code);

  revalidatePath("/snippets");
  redirect("/snippets");
}

export async function getFavoriteSnippets(ids: number[]) {
  return getSnippetsByIds(ids);
}
