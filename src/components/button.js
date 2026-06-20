export const Button = ({ label, onClick, variant = "primary", disabled }) => {
  let classes = "";

  switch (variant) {
    case "icon":
      classes = `
        px-5 py-3
        rounded-full
        bg-pink-100
        text-black
        font-semibold
        shadow-md
        hover:bg-pink-200
        hover:scale-105
        active:scale-95
        transition-all
        duration-200
        cursor-pointer
      `;
      break;

    default:
      classes = `
        px-8 py-4
        rounded-xl
        bg-gradient-to-r
        from-fuchsia-400
        to-pink-400
        text-white
        font-semibold
        shadow-lg
        hover:shadow-xl
        hover:scale-105
        active:scale-95
        transition-all
        duration-200
        disabled:bg-gray-300
        disabled:text-gray-500
        disabled:shadow-none
        disabled:scale-100
        disabled:cursor-not-allowed
        cursor-pointer
      `;
  }

  return (
    <button onClick={onClick} className={classes} disabled={disabled}>
      {label}
    </button>
  );
};
