import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Trove",
  description: "Pinterest-style product discovery for global marketplaces."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
            <Link href="/" className="text-2xl font-black tracking-tight">
              Trove
            </Link>
            <div className="hidden flex-1 sm:block">
              <SearchBar compact />
            </div>
            <nav className="ml-auto flex items-center gap-1">
              <Button asChild variant="ghost" size="sm">
                <Link href="/search">Search</Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/boards">Boards</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/submit">Submit</Link>
              </Button>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
