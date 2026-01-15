import { useCallback, useRef } from "react";

/**
 * Keyboard focus management hook (WCAG 2.1.2, 2.4.3)
 */
export default function useKeyboardFocus() {
  const lastFocusedElement = useRef(null);

  // Move focus to element by ID
  const moveFocus = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }, []);

  // Call when opening a modal
  const saveFocus = () => {
    lastFocusedElement.current = document.activeElement;
  };

  // Call when closing a modal
  const restoreFocus = () => {
    lastFocusedElement.current?.focus?.();
  };

  // Trap focus inside container
  const trapFocus = useCallback((e, containerRef) => {
    if (e.key !== "Tab" || !containerRef?.current) return;

    const focusable = containerRef.current.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  return {
    moveFocus,
    trapFocus,
    saveFocus,
    restoreFocus,
  };
}
