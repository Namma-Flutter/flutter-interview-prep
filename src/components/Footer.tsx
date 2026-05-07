import Link from 'next/link';
import { APP_VERSION, getVersionDate } from '@/lib/version';
import { siteConfig } from '@/config/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.name}</h3>
            <p className="text-gray-400 text-sm">
              Comprehensive collection of 300+ Flutter and Dart interview questions.
              Perfect for developers preparing for technical interviews.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm">
                  All Questions
                </Link>
              </li>
              <li>
                <Link href="/categories/" className="text-gray-400 hover:text-white text-sm">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-gray-400 hover:text-white text-sm">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy/" className="text-gray-400 hover:text-white text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Version {APP_VERSION} • Updated {getVersionDate()}
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with ❤️ for the Flutter community
          </p>
        </div>
      </div>
    </footer>
  );
}
