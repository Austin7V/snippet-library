import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Snippet Library",
  description: "a simple library for useful code snippets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Code Snippet Library</h1>
        </header>
        {children}
      </body>
    </html>
  );
}
