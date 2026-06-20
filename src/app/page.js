"use client";

import { useState } from "react";
import { quotes as initialQuotes } from "@/quotes";

import { Button } from "@/components/button";
import { Card } from "@/components/Card";
import { QuoteText } from "@/components/QuoteText";
import { AuthorText } from "@/components/AuthorText";

const userId = "user-1";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [quotes, setQuotes] = useState(initialQuotes);

  function handleNextClick() {
    if (index < quotes.length - 1) {
      setIndex(index + 1);
    }
  }

  function handlePrevClick() {
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  function handleLike() {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote, quoteIndex) => {
        if (quoteIndex !== index) {
          return quote;
        }

        const isLiked = quote.likedBy.includes(userId);

        return {
          ...quote,
          likedBy: isLiked
            ? quote.likedBy.filter((id) => id !== userId)
            : [...quote.likedBy, userId],
        };
      }),
    );
  }

  const currentQuote = quotes[index];

  const isLiked = currentQuote.likedBy.includes(userId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 flex items-center justify-center p-8">
      <main className="w-full max-w-3xl">
        <Card liked={isLiked}>
          <div className="flex justify-end mb-6 text-black">
            <Button
              onClick={handleLike}
              label={isLiked ? "💔 Unlike" : "❤️ Like"}
              variant="icon"
            />
          </div>

          <QuoteText>{currentQuote.quote}</QuoteText>

          <AuthorText>{currentQuote.author}</AuthorText>

          <div className="mt-10 flex justify-between gap-4">
            <Button
              onClick={handlePrevClick}
              label="← Previous"
              disabled={index === 0}
            />

            <Button
              onClick={handleNextClick}
              label="Next →"
              variant="primary"
              disabled={index === quotes.length - 1}
            />
          </div>
        </Card>
      </main>
    </div>
  );
}
