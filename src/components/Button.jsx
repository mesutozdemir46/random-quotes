export function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
  className = "",
}) {
  const base =
    "inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold transition-all duration-200 focus:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 hover:shadow-md",

    secondary:
      "border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-50",

    danger:
      "bg-rose-500 text-white shadow-sm hover:bg-rose-600 hover:shadow-md",
       like:
    "bg-rose-100 text-rose-600 hover:bg-rose-200",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}