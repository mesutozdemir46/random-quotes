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

  return (
    <>
      <Navbar />

<div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 flex items-center justify-center">        <div className="w-full max-w-2xl">

<Card liked={isLiked}>
  <div className="p-10 mt-6">
    {/* Like */}
    <div className="text-center">
    <Button
 variant={isLiked ? "like" : "primary"}
    onClick={() => toggleLike(currentQuote.id)}
>
  {isLiked ? "❤️ Liked" : "🤍 Like Quote"}
</Button>
    </div>

    {/* Quote */}
    <div className="flex flex-1 flex-col items-center justify-center">
      <QuoteText>{currentQuote.quote}</QuoteText>

      <AuthorText>{currentQuote.author}</AuthorText>
    </div>

    {/* Navigation */}
   <div className="mt-10 flex gap-4">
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
        </div>
      </div>
    </>
  );
}