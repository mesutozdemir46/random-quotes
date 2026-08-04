export function AuthorText({ children }) {
  return (
    <p className="mt-8 text-center text-base italic font-medium text-slate-500 dark:text-slate-400 sm:text-lg md:text-xl">
      — {children}
    </p>
  );
}