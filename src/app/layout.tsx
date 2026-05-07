import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${siteConfig.name} - 366 Questions for Senior Developers`,
  description: siteConfig.description,
  keywords: ["flutter", "dart", "interview questions", "state management", "bloc", "getx", "riverpod", "flutter developer", "mobile development"],
  authors: [{ name: siteConfig.author.name }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/flutter-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: `${siteConfig.name} - 366 Questions`,
    description: "Comprehensive Flutter interview preparation resource",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = siteConfig.analytics.gaMeasurementId;
  const googleVerification = siteConfig.verification.googleSiteVerification;
  const adsenseEnabled = siteConfig.adsense.enabled;
  const adsensePublisherId = siteConfig.adsense.publisherId;

  return (
    <html lang="en">
      <head>
        {/* Google Search Console Verification */}
        {googleVerification && (
          <meta name="google-site-verification" content={googleVerification} />
        )}

        {/* Google AdSense - only if enabled via env */}
        {adsenseEnabled && adsensePublisherId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsensePublisherId}`}
            crossOrigin="anonymous"
          />
        )}

        {/* Google Analytics - only if ID is provided */}
        {gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
