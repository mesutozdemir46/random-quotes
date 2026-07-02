export function AuthorText({ children }) {
  return (
    <p className="mt-8 text-lg italic text-slate-500">
      — {children}
    </p>
  );
}