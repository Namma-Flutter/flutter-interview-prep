export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Flutter Interview Questions',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description:
    'Comprehensive collection of Flutter and Dart interview questions covering state management, architecture patterns, widgets, testing, and more.',
  author: {
    name: process.env.NEXT_PUBLIC_AUTHOR_NAME ?? 'Flutter Interview Questions',
    linkedin: process.env.NEXT_PUBLIC_AUTHOR_LINKEDIN ?? '',
    bmcUsername: process.env.NEXT_PUBLIC_BMC_USERNAME ?? '',
  },
  adsense: {
    publisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID ?? '',
    enabled: process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true',
  },
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '',
  },
  verification: {
    googleSiteVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  },
};
