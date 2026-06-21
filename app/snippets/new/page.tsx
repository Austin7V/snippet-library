import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSnippet } from "@/lib/services/snippetsService";

export default function NewSnippetPage() {
  async function addSnippet(formData: FormData) {
    "use server";

    const title = formData.get("title") as string;
    const language = formData.get("language") as string;
    const description = formData.get("description") as string;
    const code = formData.get("code") as string;

    createSnippet(title, language, description, code);

    revalidatePath("/snippets");
    redirect("/snippets");
  }

  return (
    <main>
      <Link href="/snippets">Back to all snippets</Link>

      <h2>Create a new snippet</h2>

      <form action={addSnippet}>
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" name="title" type="text" required />
        </div>

        <div>
          <label htmlFor="language">Language</label>
          <input id="language" name="language" type="text" required />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <input id="description" name="description" type="text" required />
        </div>

        <div>
          <label htmlFor="code">Code</label>
          <textarea id="code" name="code" rows={8} required />
        </div>

        <button type="submit">Create snippet</button>
      </form>
    </main>
  );
}
