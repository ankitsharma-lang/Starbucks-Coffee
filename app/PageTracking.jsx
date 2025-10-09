'use client';
import { useEffect, useRef } from 'react';
import { useNinetailed } from '@ninetailed/experience.js-next';

export default function PageTracking() {
  const ninetailed = useNinetailed();
  const sent = useRef(false); // avoid double-fire in dev StrictMode

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;

    // Create/refresh the profile for this route (mandatory on App Router)
    ninetailed.page({ path: window.location.pathname });

    // Your metric event (used by Insights)
    ninetailed.track('page_view', { path: window.location.pathname });
  }, [ninetailed]);

  return null;
}
