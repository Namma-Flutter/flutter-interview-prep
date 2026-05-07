'use client';

import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site';

interface AdSenseProps {
  adSlot: string;
  adFormat?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  style?: React.CSSProperties;
  className?: string;
}

export default function AdSense({
  adSlot,
  adFormat = 'auto',
  style = { display: 'block' },
  className = '',
}: AdSenseProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isAdLoaded = useRef(false);

  useEffect(() => {
    // Only load ad once
    if (isAdLoaded.current) {
      return;
    }

    try {
      // Check if ad element exists and hasn't been loaded yet
      if (adRef.current && !adRef.current.dataset.adsbygoogleStatus) {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isAdLoaded.current = true;
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }

    // Cleanup function
    return () => {
      // Don't reset on unmount to prevent re-initialization
      // isAdLoaded.current = false;
    };
  }, []); // Empty dependency array - run once

  return (
    <div className={`adsense-container ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={style}
        data-ad-client={siteConfig.adsense.publisherId}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}

// Pre-configured ad components for common placements
export function HeaderAd() {
  return (
    <AdSense
      adSlot="1234567890" // Replace with your ad slot ID
      adFormat="horizontal"
      className="my-4"
    />
  );
}

export function SidebarAd() {
  return (
    <AdSense
      adSlot="0987654321" // Replace with your ad slot ID
      adFormat="rectangle"
      style={{ display: 'block', width: '300px', height: '250px' }}
      className="sticky top-20"
    />
  );
}

export function InContentAd() {
  return (
    <AdSense
      adSlot="1122334455" // Replace with your ad slot ID
      adFormat="fluid"
      className="my-8"
    />
  );
}
