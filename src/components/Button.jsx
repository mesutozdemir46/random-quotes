export function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  const base = `
    inline-flex
    items-center
    justify-center
    rounded-xl
    px-5
    py-3
    text-sm
    font-semibold
    transition-all
    duration-200
    active:scale-95
    disabled:cursor-not-allowed
    disabled:opacity-50

    focus-visible:outline-none
    focus-visible:ring-4
    focus-visible:ring-indigo-400/40
    focus-visible:ring-offset-2
    dark:focus-visible:ring-offset-slate-900
  `;

  const variants = {
    primary: `
      bg-indigo-600
      text-white
      shadow-md
      hover:bg-indigo-700
      hover:shadow-lg
    `,

    secondary: `
      bg-white
      dark:bg-slate-800
      text-slate-700
      dark:text-slate-100
      border
      border-slate-300
      dark:border-slate-700
      hover:bg-slate-100
      dark:hover:bg-slate-700
    `,

    danger: `
      bg-rose-500
      text-white
      shadow-md
      hover:bg-rose-600
      hover:shadow-lg
    `,

    like: `
      bg-rose-100
      dark:bg-rose-900/40
      text-rose-600
      dark:text-rose-300
      border
      border-rose-200
      dark:border-rose-800
      hover:bg-rose-200
      dark:hover:bg-rose-900/60
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}