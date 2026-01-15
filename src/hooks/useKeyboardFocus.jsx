import { useEffect, useCallback } from 'react';

/**
 * Hook to manage focus for keyboard navigation.
 */
export default function useKeyboardFocus() {
  
  // Moves focus to a specific element by ID
  const moveFocus = useCallback((elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.setAttribute('tabIndex', '-1'); // Ensure it can receive focus
      element.focus();
    }
  }, []);

  // Trap focus inside an element (useful for Modals)
  const trapFocus = (e, containerRef) => {
    if (e.key !== 'Tab') return;

    const focusableElements = containerRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) { // Shift + Tab
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else { // Tab
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  };

  return { moveFocus, trapFocus };
}