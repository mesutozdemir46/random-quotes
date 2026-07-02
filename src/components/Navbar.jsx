"use client";

import Link from "next/link";
import { useQuotes } from "@/app/context/QuotesContext";

export function Navbar() {
  const { likedQuotes } = useQuotes();

  return (
    <header className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-6">
        <Link
          href="/"
          className="text-2xl font-bold"
        >
          📚 Random Quotes
        </Link>

        <nav className="flex gap-6">
          <Link
            href="/"
            className="hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/user/quotes/favourite"
            className="hover:text-blue-600"
          >
            ❤️ Favourite ({likedQuotes.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}