'use client';

import { useEffect, useState } from 'react';

interface AdBlockDetectorProps {
  showMessage?: boolean; // Whether to show a message to users with ad blockers
  onDetected?: (isBlocked: boolean) => void; // Callback when detection completes
}

export default function AdBlockDetector({
  showMessage = true,
  onDetected
}: AdBlockDetectorProps) {
  const [adBlockEnabled, setAdBlockEnabled] = useState<boolean | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const detectAdBlock = async () => {
      try {
        // Method 1: Check if AdSense script is blocked
        const adsenseTest = document.createElement('div');
        adsenseTest.innerHTML = '&nbsp;';
        adsenseTest.className = 'adsbox ad-placement adsbygoogle';
        adsenseTest.style.cssText = 'width: 1px !important; height: 1px !important; position: absolute !important; left: -10000px !important; top: -1000px !important;';
        document.body.appendChild(adsenseTest);

        // Wait a bit for ad blockers to process
        await new Promise(resolve => setTimeout(resolve, 100));

        const isBlocked = adsenseTest.offsetHeight === 0 ||
                         adsenseTest.offsetWidth === 0 ||
                         adsenseTest.offsetParent === null ||
                         window.getComputedStyle(adsenseTest).display === 'none';

        document.body.removeChild(adsenseTest);

        // Method 2: Check if adsbygoogle array exists
        // @ts-ignore
        const adsbyGoogleExists = typeof window.adsbygoogle !== 'undefined';

        // Method 3: Try to fetch a common ad-related URL
        let fetchBlocked = false;
        try {
          const response = await fetch(
            'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
            { method: 'HEAD', mode: 'no-cors' }
          );
        } catch (e) {
          fetchBlocked = true;
        }

        const adBlockDetected = isBlocked || !adsbyGoogleExists || fetchBlocked;

        setAdBlockEnabled(adBlockDetected);
        if (adBlockDetected && showMessage) {
          // Wait 3 seconds before showing banner (less intrusive)
          setTimeout(() => setShowBanner(true), 3000);
        }

        // Call callback if provided
        if (onDetected) {
          onDetected(adBlockDetected);
        }

        // Log to console (for analytics)
        if (adBlockDetected) {
          console.log('Ad blocker detected');
        }

      } catch (error) {
        console.error('Ad block detection error:', error);
        setAdBlockEnabled(null);
      }
    };

    detectAdBlock();
  }, [showMessage, onDetected]);

  // Don't render anything if detection hasn't completed or ad block is not detected
  if (!showBanner || !adBlockEnabled) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-yellow-50 border-t-4 border-yellow-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <svg
                className="w-6 h-6 text-yellow-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900">
                Ad Blocker Detected
              </h3>
            </div>
            <p className="text-gray-700 text-sm mb-3">
              We noticed you&apos;re using an ad blocker. We understand! However, ads help us keep
              this resource <strong>100% free</strong> for developers like you.
            </p>
            <p className="text-gray-600 text-sm">
              💡 <strong>Consider whitelisting us</strong> to support free Flutter interview
              preparation for the community. We only show non-intrusive, relevant ads.
            </p>
          </div>
          <button
            onClick={() => setShowBanner(false)}
            className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// Hook version for custom usage
export function useAdBlockDetector() {
  const [adBlockEnabled, setAdBlockEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    const detectAdBlock = async () => {
      try {
        const testDiv = document.createElement('div');
        testDiv.innerHTML = '&nbsp;';
        testDiv.className = 'adsbox';
        testDiv.style.cssText = 'width: 1px !important; height: 1px !important; position: absolute !important; left: -10000px !important;';
        document.body.appendChild(testDiv);

        await new Promise(resolve => setTimeout(resolve, 100));

        const isBlocked = testDiv.offsetHeight === 0;
        document.body.removeChild(testDiv);

        setAdBlockEnabled(isBlocked);
      } catch (error) {
        setAdBlockEnabled(null);
      }
    };

    detectAdBlock();
  }, []);

  return adBlockEnabled;
}
