"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { addSnippet } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type NewSnippetFormValues = {
  title: string;
  language: string;
  description: string;
  code: string;
};

export default function NewSnippetForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewSnippetFormValues>();

  function onSubmit(data: NewSnippetFormValues) {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("language", data.language);
    formData.append("description", data.description);
    formData.append("code", data.code);

    startTransition(() => {
      addSnippet(formData);
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>

        <Input
          id="title"
          type="text"
          placeholder="Example: React useState"
          {...register("title", {
            required: "Title is required",
            minLength: {
              value: 2,
              message: "Title must be at least 2 characters",
            },
          })}
        />

        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="language">Language</Label>

        <Input
          id="language"
          type="text"
          placeholder="Example: JavaScript"
          {...register("language", {
            required: "Language is required",
            minLength: {
              value: 2,
              message: "Language must be at least 2 characters",
            },
          })}
        />

        {errors.language && (
          <p className="text-sm text-destructive">{errors.language.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>

        <Input
          id="description"
          type="text"
          placeholder="Short explanation of the snippet"
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 5,
              message: "Description must be at least 5 characters",
            },
          })}
        />

        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="code">Code</Label>

        <textarea
          id="code"
          rows={10}
          placeholder="Paste your code here..."
          className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring min-h-40 w-full rounded-md border px-3 py-2 text-sm font-mono focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          {...register("code", {
            required: "Code is required",
            minLength: {
              value: 10,
              message: "Code must be at least 10 characters",
            },
          })}
        />

        {errors.code && (
          <p className="text-sm text-destructive">{errors.code.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create snippet"}
      </Button>
    </form>
  );
}
