"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";

type SnippetCodeEditorProps = {
  code: string;
  language: string;
};

export default function SnippetCodeEditor({
  code,
  language,
}: SnippetCodeEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCode, setEditedCode] = useState(code);

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsEditing((currentValue) => !currentValue)}
      >
        {isEditing ? "View code block" : "Edit code"}
      </Button>

      {isEditing ? (
        <div className="overflow-hidden rounded-md border">
          <Editor
            height="400px"
            language={language.toLowerCase()}
            value={editedCode}
            onChange={(value) => setEditedCode(value || "")}
            theme="vs-dark"
            options={{
              minimap: {
                enabled: false,
              },
              fontSize: 14,
              wordWrap: "on",
              scrollBeyondLastLine: false,
            }}
          />
        </div>
      ) : (
        <pre className="overflow-x-auto rounded-md bg-muted p-4 text-sm">
          <code>{editedCode}</code>
        </pre>
      )}
    </div>
  );
}
