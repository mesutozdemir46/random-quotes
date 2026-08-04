"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useQuotes } from "@/app/context/QuotesContext";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { likedQuotes } = useQuotes();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">

        <Link
          href="/"
          className="text-xl font-bold tracking-tight transition hover:text-indigo-600 dark:hover:text-indigo-400 sm:text-2xl"
        >
          📚 Random Quotes
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-5"
        >
          <Link
            href="/"
            className="text-sm font-medium transition hover:text-indigo-600 dark:hover:text-indigo-400 sm:text-base"
          >
            Home
          </Link>

          <Link
            href="/user/quotes/favourite"
            className="text-sm font-medium transition hover:text-indigo-600 dark:hover:text-indigo-400 sm:text-base"
          >
            ❤️ Favourite
            {mounted && (
              <span className="ml-1 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
                {likedQuotes.length}
              </span>
            )}
          </Link>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}