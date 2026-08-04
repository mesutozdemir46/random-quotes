export function Card({
  children,
  className = "",
}) {
  return (
    <section
      className={`
        w-full
        rounded-3xl
        border
        border-slate-200/70
        dark:border-slate-700/70

        bg-white/80
        dark:bg-slate-900/80

        backdrop-blur-xl

        p-6
        sm:p-8
        md:p-10
        lg:p-12

        shadow-xl
        shadow-slate-200/50
        dark:shadow-black/30

        transition-all
        duration-300

        hover:-translate-y-1
        hover:shadow-2xl

        ${className}
      `}
    >
      {children}
    </section>
  );
}