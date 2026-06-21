"use client";

import Link from "next/link";
import { useState } from "react";
import type { Snippet } from "@/lib/services/snippetsService";
import FavoriteButton from "@/components/FavoriteButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SnippetFilterProps = {
  snippets: Snippet[];
};

export default function SnippetFilter({ snippets }: SnippetFilterProps) {
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  const languages = [
    "All",
    ...Array.from(new Set(snippets.map((snippet) => snippet.language))),
  ];

  const filteredSnippets =
    selectedLanguage === "All"
      ? snippets
      : snippets.filter((snippet) => snippet.language === selectedLanguage);

  return (
    <section className="space-y-6">
      <div className="w-full max-w-xs">
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by language" />
          </SelectTrigger>

          <SelectContent>
            {languages.map((language) => (
              <SelectItem key={language} value={language}>
                {language}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ul className="grid gap-4">
        {filteredSnippets.map((snippet) => (
          <li key={snippet.id}>
            <Card>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <CardTitle>
                  <Link href={`/snippets/${snippet.id}`}>{snippet.title}</Link>
                </CardTitle>

                <FavoriteButton snippetId={snippet.id} />
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Language:</strong> {snippet.language}
                </p>

                <p>{snippet.description}</p>

                <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
                  <code>{snippet.code}</code>
                </pre>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
