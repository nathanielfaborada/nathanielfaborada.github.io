import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * AnalyticsTracker component
 * Automatically dispatches page_view events to Google Analytics (GA4)
 * on every client-side route navigation in the React Router SPA.
 */
export default function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    // Defer slightly to ensure page-level useDocumentTitle has updated document.title
    const timeoutId = setTimeout(() => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          page_path: location.pathname + location.search,
          page_title: document.title || 'Nathaniel Faborada | Junior Software Developer',
          page_location: window.location.href,
        });
      }
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [location]);

  return null;
}
