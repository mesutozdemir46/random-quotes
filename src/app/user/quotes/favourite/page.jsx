"use client";

import Link from "next/link";

import { useQuotes } from "@/app/context/QuotesContext";

import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { QuoteText } from "@/components/QuoteText";
import { AuthorText } from "@/components/AuthorText";

export default function FavouritePage() {
  const {
    likedQuotes,
    toggleLike,
  } = useQuotes();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200">
        <div className="mx-auto max-w-4xl px-6 py-12">

          <h1 className="mb-10 text-4xl font-bold">
            ❤️ Favourite Quotes
          </h1>

          {likedQuotes.length === 0 ? (
          <Card liked={isLiked}>
 <div className="flex min-h-[480px] flex-col">

    {/* Like */}
    <div className="flex justify-center">
      <Button
        variant={isLiked ? "danger" : "primary"}
        onClick={() => toggleLike(currentQuote.id)}
      >
        {isLiked ? "Unlike" : "Like Quote"}
      </Button>
    </div>

    {/* Quote */}
    <div className="flex flex-1 flex-col items-center justify-center py-12">
      <QuoteText>{currentQuote.quote}</QuoteText>

      <AuthorText>{currentQuote.author}</AuthorText>
    </div>

    {/* Navigation */}
    <div className="flex gap-4">
      <Button
        className="flex-1"
        variant="secondary"
        onClick={previousQuote}
        disabled={currentIndex === 0}
      >
        ← Previous
      </Button>

      <Button
        className="flex-1"
        variant="primary"
        onClick={nextQuote}
        disabled={currentIndex === quotes.length - 1}
      >
        Next →
      </Button>
    </div>

  </div>
</Card>
          ) : (
           <div className="flex flex-col gap-8">

              {likedQuotes.map((quote) => (
                <Card key={quote.id} liked>
  <div className="flex flex-col gap-6">
    <QuoteText>{quote.quote}</QuoteText>

    <AuthorText>{quote.author}</AuthorText>

    <div className="flex justify-end">
      <Button
        variant="danger"
        onClick={() => toggleLike(quote.id)}
      >
        Remove
      </Button>
    </div>
  </div>
</Card>
              ))}

            </div>
          )}

        </div>
      </main>
    </>
  );
}