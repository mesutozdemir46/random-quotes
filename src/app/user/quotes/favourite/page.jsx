"use client";

import Link from "next/link";

import { useQuotes } from "@/app/context/QuotesContext";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/Button";

export default function FavouritePage() {
  const { likedQuotes, toggleLike } = useQuotes();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4 py-12">

          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              ❤️ Favourite Quotes
            </h1>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              {likedQuotes.length} favourite
              {likedQuotes.length !== 1 ? " quotes" : " quote"}
            </p>
          </div>

          {likedQuotes.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 p-12 text-center backdrop-blur-xl">

              <div className="text-6xl">
                💔
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                No favourite quotes yet
              </h2>

              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Like your favourite quotes and they will appear here.
              </p>

              <div className="mt-8">
                <Link href="/">
                  <Button variant="primary">
                    Browse Quotes
                  </Button>
                </Link>
              </div>

            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {likedQuotes.map((quote) => (
                <article
                  key={quote.id}
                  className="
                    flex
                    flex-col
                    justify-between
                    rounded-3xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white/80
                    dark:bg-slate-900/80
                    p-6
                    backdrop-blur-xl
                    shadow-lg
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-2xl
                  "
                >

                  <div>

                    <div className="mb-5 text-3xl">
                      💬
                    </div>

                    <p className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
                      "{quote.quote}"
                    </p>

                    <p className="mt-6 italic text-slate-500 dark:text-slate-400">
                      — {quote.author}
                    </p>

                  </div>

                  <Button
                    variant="like"
                    className="mt-8 w-full"
                    onClick={() => toggleLike(quote.id)}
                    aria-label={`Remove ${quote.author} quote from favourites`}
                  >
                    ❤️ Remove Favourite
                  </Button>

                </article>
              ))}

            </div>
          )}

        </div>
      </main>
    </>
  );
}