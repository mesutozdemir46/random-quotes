export function AuthorText({ children }) {
  return (
    <p className="mb-8 text-right text-lg font-medium text-zinc-500">
      — {children}
    </p>
  );
}
