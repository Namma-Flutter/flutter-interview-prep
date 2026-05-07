import Link from 'next/link';
import questionsData from '../../../data/questions.json';
import { QuestionsData } from '@/types/question';
import { siteConfig } from '@/config/site';

const data = questionsData as QuestionsData;

export const metadata = {
  title: 'About - Flutter Interview Questions',
  description: 'Learn about our comprehensive Flutter interview preparation resource with 319+ questions collected from real interviews covering all topics.',
};

// Format date consistently for SSR/client hydration
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          About Flutter Interview Questions
        </h1>

        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              Welcome to Flutter Interview Questions, your comprehensive resource for acing
              Flutter developer interviews. This collection contains {data.metadata.totalQuestions}+ carefully
              curated questions collected from attending interviews directly, covering everything from Dart basics to advanced architecture
              patterns.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">What We Cover</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Core Topics</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Dart Language Fundamentals</li>
                  <li>✓ Flutter Framework Basics</li>
                  <li>✓ Widgets & UI Components</li>
                  <li>✓ State Management (GetX, BLoC, Riverpod)</li>
                  <li>✓ Architecture Patterns (MVC, MVVM, Clean)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Advanced Topics</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Async Programming & Isolates</li>
                  <li>✓ Native Integration</li>
                  <li>✓ Performance Optimization</li>
                  <li>✓ Testing & Debugging</li>
                  <li>✓ Security Best Practices</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Question Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}/`}
                  className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <span className="text-sm text-gray-500">{category.count}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">How to Use This Resource</h2>
            <ol className="space-y-4 text-gray-700">
              <li>
                <strong>1. Browse by Category:</strong> Explore questions organized by topic
                to focus on specific areas of Flutter development.
              </li>
              <li>
                <strong>2. Search & Filter:</strong> Use our powerful search to find questions
                by keywords, tags, or difficulty level.
              </li>
              <li>
                <strong>3. Practice Regularly:</strong> Review questions daily to reinforce
                your knowledge and prepare for interviews.
              </li>
              <li>
                <strong>4. Learn from Resources:</strong> Follow the provided links for
                in-depth explanations and additional learning materials.
              </li>
            </ol>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Additional Resources</h2>
            <p className="text-gray-700 mb-4">
              Expand your Flutter knowledge with these curated resources:
            </p>
            <ul className="space-y-3">
              {data.resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    {resource.title}
                  </a>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary-50 border-l-4 border-primary-500 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Stay Updated</h2>
            <p className="text-gray-700 mb-4">
              This resource is continuously updated with new questions and improvements.
              Last updated: {formatDate(data.metadata.lastUpdated)}
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Start Practicing →
            </Link>
          </div>

          {siteConfig.author.linkedin && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-4 text-center">Connect With Me</h2>
              <p className="text-gray-700 text-center mb-6">
                Have questions, suggestions, or want to collaborate? Connect with me on LinkedIn!
              </p>
              <div className="flex justify-center">
                <a
                  href={siteConfig.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
