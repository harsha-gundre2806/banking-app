import { useCallback, useRef } from "react";

/**
 * Hook to announce messages to screen readers (WCAG 4.1.3).
 */
export default function useAriaAnnounce() {
  const politeRef = useRef(null);
  const assertiveRef = useRef(null);

  const announce = useCallback((message, priority = "polite") => {
    const region =
      priority === "assertive" ? assertiveRef.current : politeRef.current;

    if (!region) return;

    // Force screen reader to re-read even same message
    region.textContent = "";
    setTimeout(() => {
      region.textContent = message;
    }, 50);
  }, []);

  const AnnouncementRegion = () => (
    <>
      {/* Polite announcements */}
      <div
        ref={politeRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />

      {/* Assertive announcements */}
      <div
        ref={assertiveRef}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      />
    </>
  );

  return { announce, AnnouncementRegion };
}
