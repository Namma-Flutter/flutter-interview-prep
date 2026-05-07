import Link from 'next/link';
import questionsData from '../../../data/questions.json';
import { QuestionsData } from '@/types/question';

const data = questionsData as QuestionsData;

export const metadata = {
  title: 'All Categories - Flutter Interview Questions',
  description: `Browse ${data.categories.length} categories of Flutter interview questions covering Dart, state management, architecture, widgets, and more.`,
};

export default function CategoriesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Browse by Category
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-6">
            {data.categories.length} categories covering all aspects of Flutter development
          </p>
          <p className="text-lg text-primary-200 max-w-3xl">
            From Dart basics to advanced architecture patterns, find questions organized by topic
            to help you focus your interview preparation.
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}/`}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 border-t-4 border-primary-500"
            >
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-900">{category.name}</h2>
                <span className="bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {category.count}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{category.description}</p>
              <div className="flex items-center text-primary-600 font-medium text-sm">
                Explore questions
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Question Statistics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {data.metadata.totalQuestions}
              </div>
              <div className="text-gray-600">Total Questions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {data.categories.length}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {Math.round(data.metadata.totalQuestions / data.categories.length)}
              </div>
              <div className="text-gray-600">Avg per Category</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-primary-50 border-l-4 border-primary-500 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Start?</h2>
          <p className="text-gray-700 mb-6">
            Browse all questions or jump into a specific category to begin your interview preparation.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
          >
            View All Questions →
          </Link>
        </div>
      </div>
    </div>
  );
}
