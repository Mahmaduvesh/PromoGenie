export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded transition ${className}`}
    >
      {children}
    </button>
  );
}
