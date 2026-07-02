"use client";

import { QuotesProvider } from "./context/QuotesContext";

export default function Providers({ children }) {
  return <QuotesProvider>{children}</QuotesProvider>;
}