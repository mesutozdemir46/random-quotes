export function QuoteText({ children }) {
  return (
    <h1 className="text-center text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl break-words">
      “{children}”
    </h1>
  );
}