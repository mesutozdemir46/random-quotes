"use client";

import { useQuotes } from "@/app/context/QuotesContext";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { QuoteText } from "@/components/QuoteText";
import { AuthorText } from "@/components/AuthorText";

export default function Home() {
  const {
    currentQuote,
    currentIndex,
    quotes,
    isLiked,
    nextQuote,
    previousQuote,
    toggleLike,
  } = useQuotes();

  if (!currentQuote) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center">
          <p className="text-slate-500 dark:text-slate-400">
            Loading quote...
          </p>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
        <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center justify-center px-4 py-10">

          <Card className="max-w-3xl">

            <div className="space-y-10">

              <div className="flex justify-center">

                <Button
                  variant={isLiked ? "like" : "primary"}
                  aria-label={
                    isLiked
                      ? "Remove quote from favourites"
                      : "Add quote to favourites"
                  }
                  onClick={() => toggleLike(currentQuote.id)}
                >
                  {isLiked ? "❤️ Liked" : "🤍 Like Quote"}
                </Button>

              </div>

              <section className="space-y-8">

                <QuoteText>
                  {currentQuote.quote}
                </QuoteText>

                <AuthorText>
                  {currentQuote.author}
                </AuthorText>

              </section>

              <div className="flex flex-col gap-4 sm:flex-row">

                <Button
                  variant="secondary"
                  className="flex-1"
                  disabled={currentIndex === 0}
                  onClick={previousQuote}
                >
                  ← Previous
                </Button>

                <Button
                  variant="primary"
                  className="flex-1"
                  disabled={currentIndex === quotes.length - 1}
                  onClick={nextQuote}
                >
                  Next →
                </Button>

              </div>

              <div className="text-center text-sm text-slate-500 dark:text-slate-400">
                Quote {currentIndex + 1} of {quotes.length}
              </div>

            </div>

          </Card>

        </div>
      </main>
    </>
  );
}