export function QuoteText({ children }) {
  return (
    <h2 className="mb-6 text-3xl font-semibold italic leading-relaxed text-zinc-800">
      "{children}"
    </h2>
  );
}
