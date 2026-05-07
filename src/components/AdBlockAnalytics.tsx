'use client';

import { useEffect } from 'react';

/**
 * Silent ad blocker detection for analytics tracking
 * Doesn't show any UI, just tracks the data
 */
export default function AdBlockAnalytics() {
  useEffect(() => {
    const detectAndTrack = async () => {
      try {
        // Modern detection: try to fetch AdSense script
        let isBlocked = false;
        try {
          await fetch(
            'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
            { method: 'HEAD', mode: 'no-cors', cache: 'no-store' }
          );
          isBlocked = false;
        } catch (e) {
          isBlocked = true;
        }

        // Wait for async script to load, then check again
        await new Promise(resolve => setTimeout(resolve, 2000));

        // @ts-ignore
        if (typeof window.adsbygoogle === 'undefined') {
          isBlocked = true;
        }

        // Store in localStorage for analytics
        if (typeof window !== 'undefined') {
          localStorage.setItem('adblock_detected', isBlocked ? 'true' : 'false');
          localStorage.setItem('adblock_check_time', new Date().toISOString());
        }

        // Send to Google Analytics if available
        // @ts-ignore
        if (typeof window.gtag !== 'undefined') {
          // @ts-ignore
          window.gtag('event', 'adblock_detection', {
            event_category: 'ads',
            event_label: isBlocked ? 'blocked' : 'not_blocked',
            value: isBlocked ? 1 : 0,
          });
        }

        // You can also send to your own analytics endpoint
        // fetch('/api/analytics/adblock', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({
        //     adBlockDetected: isBlocked,
        //     timestamp: new Date().toISOString(),
        //     page: window.location.pathname,
        //   }),
        // });

        // Log for debugging (remove in production if you want)
        console.log('Ad Blocker Status:', isBlocked ? 'ENABLED' : 'DISABLED');

      } catch (error) {
        console.error('Ad block detection failed:', error);
      }
    };

    // Run detection after page loads
    if (typeof window !== 'undefined') {
      detectAndTrack();
    }
  }, []);

  return null; // This component doesn't render anything
}
