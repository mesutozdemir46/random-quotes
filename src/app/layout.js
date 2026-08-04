import "@/app/globals.css";
import Providers from "@/app/providers";

export const metadata = {
  title: "Random Quotes",
  description: "Random Quotes App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}