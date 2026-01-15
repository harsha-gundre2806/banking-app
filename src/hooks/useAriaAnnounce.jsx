import { useState, useCallback } from 'react';

/**
 * Hook to announce messages to screen readers dynamically.
 * @returns {announce, AnnouncementRegion}
 */
export default function useAriaAnnounce() {
  const [announcement, setAnnouncement] = useState("");

  const announce = useCallback((message, priority = 'polite') => {
    setAnnouncement(""); // Clear previous
    // Small timeout ensures the screen reader detects the change
    setTimeout(() => {
      setAnnouncement(message);
    }, 100);
  }, []);

  // This component should be placed at the top level of your App
  const AnnouncementRegion = () => (
    <div 
      id="sr-announcer"
      role="status" 
      aria-live="polite" 
      aria-atomic="true"
      className="sr-only" 
      style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}
    >
      {announcement}
    </div>
  );

  return { announce, AnnouncementRegion };
}