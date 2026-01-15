export default function Button({
  children,
  variant = "primary",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center px-4 py-2 rounded-md font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const styles = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-600",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 focus-visible:ring-gray-400",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600",
  };

  return (
    <button
      type={type}
      className={`${base} ${styles[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
