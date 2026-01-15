import React from 'react';

export default function AccessibleIcon({ 
  icon: Icon, 
  label, 
  className = "w-6 h-6" 
}) {
  return (
    <>
      {label ? (
        // Functional Icon (e.g., a Trash icon that deletes) 
        <span className="flex items-center gap-2">
          <Icon className={className} aria-hidden="true" />
          <span className="sr-only">{label}</span>
        </span>
      ) : (
        // Decorative Icon (WCAG allows hiding if redundant) [cite: 42]
        <Icon className={className} aria-hidden="true" />
      )}
    </>
  );
}