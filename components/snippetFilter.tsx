"use client";

import Link from "next/link";
import { useState } from "react";
import type { Snippet } from "@/lib/services/snippetsService";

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
    <>
      <label htmlFor="language-filter">Filter by language: </label>

      <select
        id="language-filter"
        value={selectedLanguage}
        onChange={(event) => setSelectedLanguage(event.target.value)}
      >
        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>

      <ul>
        {filteredSnippets.map((snippet) => (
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
    </>
  );
}
