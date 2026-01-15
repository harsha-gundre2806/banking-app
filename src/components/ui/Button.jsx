import React from 'react';

export default function Button({ 
  children, 
  onClick, 
  ariaLabel, 
  variant = 'primary', 
  type = 'button',
  className = '' 
}) {
  const baseStyles = "px-6 py-3 font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-4";
  
  // High contrast variants (WCAG 1.4.3 compliant)
  const variants = {
    primary: "bg-blue-700 text-white hover:bg-blue-800 focus:ring-yellow-400",
    secondary: "bg-gray-100 text-gray-900 border-2 border-gray-900 hover:bg-gray-200 focus:ring-blue-500",
    danger: "bg-red-700 text-white hover:bg-red-800 focus:ring-yellow-400"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}