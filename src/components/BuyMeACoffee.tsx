'use client';

import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

interface BuyMeACoffeeProps {
  username?: string;
  message?: string;
}

export default function BuyMeACoffee({
  username = siteConfig.author.bmcUsername || '',
  message = 'Found these questions helpful? Support this free resource!'
}: BuyMeACoffeeProps) {
  useEffect(() => {
    // Load Buy Me a Coffee widget script
    const script = document.createElement('script');
    script.setAttribute('data-name', 'BMC-Widget');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js';
    script.setAttribute('data-id', username);
    script.setAttribute('data-description', 'Support me on Buy me a coffee!');
    script.setAttribute('data-message', message);
    script.setAttribute('data-color', '#FFDD00');
    script.setAttribute('data-position', 'Right');
    script.setAttribute('data-x_margin', '18');
    script.setAttribute('data-y_margin', '18');

    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [username, message]);

  return null; // Widget renders itself via script
}
