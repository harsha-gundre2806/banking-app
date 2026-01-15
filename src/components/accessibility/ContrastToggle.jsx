import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ContrastToggle() {
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isHighContrast) {
      // In a real app, these classes would trigger specific Tailwind theme overrides
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [isHighContrast]);

  return (
    <button
      onClick={() => setIsHighContrast(!isHighContrast)}
      aria-pressed={isHighContrast}
      className="flex items-center gap-2 p-3 font-bold border-2 border-current rounded-lg focus:ring-4 focus:ring-yellow-400"
      aria-label="Toggle High Contrast Mode"
    >
      {isHighContrast ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      <span>{isHighContrast ? "Standard Contrast" : "High Contrast"}</span>
    </button>
  );
}