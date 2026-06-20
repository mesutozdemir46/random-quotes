export function Card({ children, liked }) {
  return (
    <div
      className={`
				w-full
				rounded-3xl
				border
				p-10
				shadow-xl
				transition-all
				duration-300
				${
          liked
            ? "border-pink-400 bg-gradient-to-br from-pink-50 to-rose-100 shadow-pink-200"
            : "border-zinc-200 bg-white"
        }
			`}
    >
      {children}
    </div>
  );
}
