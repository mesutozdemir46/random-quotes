export function Card({
  children,
  className = "",
  liked = false,
}) {
  return (
   <div
  className="
    w-full
    rounded-2xl
    border
    border-red-500
    bg-yellow-100
    p-20
  "
>
  {children}
</div>
  );
}