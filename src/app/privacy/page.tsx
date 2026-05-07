export const metadata = {
  title: 'Privacy Policy - Flutter Interview Questions',
  description: 'Privacy Policy for Flutter Interview Questions website',
};

export default function PrivacyPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <div className="bg-white rounded-lg shadow-lg p-8 prose prose-lg max-w-none">
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="text-gray-700">
              Flutter Interview Questions (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, and safeguard your information when you
              visit our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
            <h3 className="text-xl font-semibold mb-3">Automatically Collected Information</h3>
            <p className="text-gray-700 mb-4">
              When you visit our website, we automatically collect certain information about your device,
              including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>IP address</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Google AdSense</h2>
            <p className="text-gray-700 mb-4">
              We use Google AdSense to display advertisements on our website. Google AdSense uses cookies
              and web beacons to serve ads based on your prior visits to our website or other websites.
            </p>
            <h3 className="text-xl font-semibold mb-3">How Google Uses Your Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Google uses cookies to serve ads based on your interests</li>
              <li>You may opt out of personalized advertising by visiting
                <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700"> Google Ads Settings</a>
              </li>
              <li>You can also visit
                <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700"> aboutads.info</a> to opt out of third-party vendor cookies
              </li>
            </ul>
            <p className="text-gray-700">
              For more information about Google&apos;s privacy practices, please visit the{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                Google Privacy & Terms page
              </a>.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to track activity on our website and store
              certain information. Cookies are files with small amounts of data which may include an
              anonymous unique identifier.
            </p>
            <h3 className="text-xl font-semibold mb-3">Types of Cookies We Use</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
              <li><strong>Advertising Cookies:</strong> Used by Google AdSense to display relevant advertisements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
            <p className="text-gray-700 mb-4">
              We may employ third-party companies and individuals to facilitate our website (&quot;Service Providers&quot;).
              These third parties have access to your information only to perform specific tasks on our behalf
              and are obligated not to disclose or use it for any other purpose.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Google AdSense:</strong> For displaying advertisements</li>
              <li><strong>Vercel:</strong> For website hosting</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
            <p className="text-gray-700">
              We implement appropriate technical and organizational measures to protect your personal
              information. However, please note that no method of transmission over the Internet or
              method of electronic storage is 100% secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Children&apos;s Privacy</h2>
            <p className="text-gray-700">
              Our website is not intended for children under the age of 13. We do not knowingly collect
              personal information from children under 13. If you are a parent or guardian and believe
              your child has provided us with personal information, please contact us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
            <p className="text-gray-700 mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to request deletion of your information</li>
              <li>Right to opt out of personalized advertising</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
            <p className="text-gray-700">
              We may update our Privacy Policy from time to time. We will notify you of any changes by
              posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>
                Via GitHub:{' '}
                <a
                  href="https://github.com/namma-flutter/flutter-interview-prep/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700"
                >
                  Open an issue
                </a>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Cookie Consent</h2>
            <p className="text-gray-700">
              By using our website, you consent to our use of cookies and the collection of information
              as described in this Privacy Policy. You can control and/or delete cookies as you wish.
              You can delete all cookies that are already on your computer and you can set most browsers
              to prevent them from being placed.
            </p>
          </section>

          <div className="bg-primary-50 border-l-4 border-primary-500 p-6 mt-8">
            <p className="text-gray-700">
              <strong>Note:</strong> This privacy policy is compliant with Google AdSense requirements
              and GDPR regulations. We are committed to protecting your privacy and using data responsibly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
