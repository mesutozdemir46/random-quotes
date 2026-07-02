export function QuoteText({ children }) {
  return (
    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 text-center">
      "{children}"
    </h1>
  );
}