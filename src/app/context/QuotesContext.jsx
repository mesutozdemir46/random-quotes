"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { quotes as initialQuotes } from "@/data/quotes";
import { userId } from "@/lib/auth";
import { loadQuotes, saveQuotes } from "@/utils/storage";

const QuotesContext = createContext(null);

export function QuotesProvider({ children }) {
  const [quotes, setQuotes] = useState(() =>
    loadQuotes(initialQuotes)
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    saveQuotes(quotes);
  }, [quotes]);

  const currentQuote = quotes[currentIndex];

  const isLiked =
    currentQuote?.likedBy?.includes(userId) ?? false;

  const likedQuotes = quotes.filter((quote) =>
    quote.likedBy.includes(userId)
  );

  function nextQuote() {
    setCurrentIndex((prev) =>
      prev < quotes.length - 1 ? prev + 1 : prev
    );
  }

  function previousQuote() {
    setCurrentIndex((prev) =>
      prev > 0 ? prev - 1 : prev
    );
  }

  function toggleLike(id) {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote) => {
        if (quote.id !== id) return quote;

        const alreadyLiked = quote.likedBy.includes(userId);

        return {
          ...quote,
          likedBy: alreadyLiked
            ? quote.likedBy.filter((id) => id !== userId)
            : [...quote.likedBy, userId],
        };
      })
    );
  }

  const value = useMemo(
    () => ({
      quotes,
      currentIndex,
      currentQuote,
      likedQuotes,
      isLiked,
      nextQuote,
      previousQuote,
      toggleLike,
    }),
    [
      quotes,
      currentIndex,
      currentQuote,
      likedQuotes,
      isLiked,
    ]
  );

  return (
    <QuotesContext.Provider value={value}>
      {children}
    </QuotesContext.Provider>
  );
}

export function useQuotes() {
  const context = useContext(QuotesContext);

  if (!context) {
    throw new Error(
      "useQuotes must be used inside QuotesProvider"
    );
  }

  return context;
}