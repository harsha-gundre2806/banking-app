import { useEffect, useState } from "react";
import { Sun, Moon, Contrast } from "lucide-react";

const MODES = {
  LIGHT: "light",
  DARK: "dark",
  CONTRAST: "contrast",
};

export default function ContrastToggle() {
  const [mode, setMode] = useState(
    () => localStorage.getItem("theme-mode") || MODES.LIGHT
  );

  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("dark", "high-contrast");

    if (mode === MODES.DARK) root.classList.add("dark");
    if (mode === MODES.CONTRAST) root.classList.add("high-contrast");

    localStorage.setItem("theme-mode", mode);
  }, [mode]);

  const buttonBase =
    "p-2 rounded-lg border transition-all focus:outline-none focus:ring-4";

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl shadow"
    >
      {/* LIGHT */}
      <button
        onClick={() => setMode(MODES.LIGHT)}
        aria-pressed={mode === MODES.LIGHT}
        className={`${buttonBase}
          ${mode === MODES.LIGHT
            ? "bg-white text-black ring-2 ring-blue-500"
            : "bg-transparent text-gray-600 dark:text-gray-300"}
        `}
      >
        <Sun />
      </button>

      {/* DARK */}
      <button
        onClick={() => setMode(MODES.DARK)}
        aria-pressed={mode === MODES.DARK}
        className={`${buttonBase}
          ${mode === MODES.DARK
            ? "bg-gray-900 text-white ring-2 ring-yellow-400"
            : "bg-transparent text-gray-600 dark:text-gray-300"}
        `}
      >
        <Moon />
      </button>

      {/* HIGH CONTRAST */}
      <button
        onClick={() => setMode(MODES.CONTRAST)}
        aria-pressed={mode === MODES.CONTRAST}
        className={`${buttonBase}
          ${mode === MODES.CONTRAST
            ? "bg-yellow-400 text-black ring-2 ring-black"
            : "bg-transparent text-gray-600 dark:text-gray-300"}
        `}
      >
        <Contrast />
      </button>
    </div>
  );
}
