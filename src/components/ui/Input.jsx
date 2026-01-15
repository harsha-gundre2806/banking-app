import React from 'react';

export default function Input({ 
  label, 
  id, 
  type = 'text', 
  error, 
  instruction, 
  ...props 
}) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Persistent Label (WCAG 3.3.2)  */}
      <label htmlFor={id} className="text-lg font-semibold text-gray-900">
        {label}
      </label>

      {/* Instruction text (e.g., format requirements)  */}
      {instruction && (
        <span id={`${id}-hint`} className="text-sm text-gray-600">
          {instruction}
        </span>
      )}

      <input
        id={id}
        type={type}
        aria-describedby={error ? `${id}-error` : instruction ? `${id}-hint` : undefined}
        aria-invalid={!!error}
        className={`p-3 border-2 rounded-md focus:ring-4 focus:ring-blue-500 focus:outline-none 
          ${error ? 'border-red-700' : 'border-gray-400'}`}
        {...props}
      />

      {/* Error Suggestion (WCAG 3.3.3)  */}
      {error && (
        <span id={`${id}-error`} role="alert" className="text-red-700 font-bold flex items-center gap-1">
          <span aria-hidden="true">⚠️</span> {error}
        </span>
      )}
    </div>
  );
}