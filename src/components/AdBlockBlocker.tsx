'use client';

import { useEffect, useState } from 'react';

/**
 * Aggressive ad blocker detection that BLOCKS content
 * until ad blocker is disabled
 */
export default function AdBlockBlocker() {
  const [adBlockEnabled, setAdBlockEnabled] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const detectAdBlock = async () => {
      try {
        // Modern ad blocker detection that works with uBO Lite and other advanced blockers

        // Method 1: Try to fetch a test ad request
        let fetchBlocked = false;
        try {
          const response = await fetch(
            'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
            { method: 'HEAD', mode: 'no-cors', cache: 'no-store' }
          );
          // If we get here without error, script loaded (no ad blocker)
          fetchBlocked = false;
        } catch (e) {
          // Fetch failed = ad blocker is blocking the request
          fetchBlocked = true;
        }

        // Method 2: Wait longer for async AdSense script to load, then check if it exists
        await new Promise(resolve => setTimeout(resolve, 2000)); // 2 second wait

        // @ts-ignore
        const adsbyGoogleMissing = typeof window.adsbygoogle === 'undefined';

        // Method 3: Check if any ad elements have been rendered
        const adElements = document.querySelectorAll('ins.adsbygoogle');
        let noAdsRendered = true;
        if (adElements.length > 0) {
          // @ts-ignore
          adElements.forEach(ad => {
            if (ad.getAttribute('data-adsbygoogle-status')) {
              noAdsRendered = false;
            }
          });
        }

        // Combine all detection methods
        const adBlockDetected = fetchBlocked || adsbyGoogleMissing || (adElements.length > 0 && noAdsRendered);

        setAdBlockEnabled(adBlockDetected);
        setIsChecking(false);

        // Log detection with details
        console.log('Ad Blocker Detection:', adBlockDetected ? 'BLOCKED' : 'ALLOWED');
        console.log('Detection Details:', {
          fetchBlocked,
          adsbyGoogleMissing,
          adElementsFound: adElements.length,
          noAdsRendered
        });

        // Track in analytics
        if (typeof window !== 'undefined' && localStorage) {
          localStorage.setItem('adblock_status', adBlockDetected ? 'enabled' : 'disabled');
          localStorage.setItem('adblock_check_time', new Date().toISOString());
        }

      } catch (error) {
        console.error('Ad block detection error:', error);
        // On error, allow content (fail open)
        setAdBlockEnabled(false);
        setIsChecking(false);
      }
    };

    detectAdBlock();
  }, []);

  // While checking, show nothing (or you could show a loading state)
  if (isChecking) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If no ad blocker detected, don't render anything (show normal content)
  if (!adBlockEnabled) {
    return null;
  }

  // Ad blocker detected - show blocking overlay
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        {/* Icon */}
        <div className="mb-6">
          <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Ad Blocker Detected
        </h2>

        {/* Message */}
        <p className="text-gray-700 mb-6 leading-relaxed">
          Please <strong>disable your ad blocker</strong> to continue viewing the content on this site.
          It would help the developer tremendously! 🙏
        </p>

        {/* Why ads matter */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-semibold text-blue-900 mb-2 text-sm">Why we need ads:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✓ Keeps all <strong>315+ questions FREE</strong></li>
            <li>✓ Supports development & maintenance</li>
            <li>✓ Helps us add more content regularly</li>
            <li>✓ No paywalls or subscriptions needed</li>
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm">How to disable ad blocker:</h3>
          <ol className="text-sm text-gray-700 space-y-2 text-left">
            <li className="flex items-start">
              <span className="font-semibold mr-2 text-primary-600">1.</span>
              <span>Click your ad blocker extension icon (top-right of browser)</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2 text-primary-600">2.</span>
              <span>Select &quot;Disable on this site&quot; or &quot;Pause AdBlock&quot;</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2 text-primary-600">3.</span>
              <span>Click the button below to reload the page</span>
            </li>
          </ol>
        </div>

        {/* Reload Button */}
        <button
          onClick={() => window.location.reload()}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Reload Page
        </button>

        {/* Small note */}
        <p className="text-xs text-gray-500 mt-4">
          Thank you for supporting free content! 💙
        </p>
      </div>
    </div>
  );
}
