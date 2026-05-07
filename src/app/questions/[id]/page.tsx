import { notFound } from 'next/navigation';
import Link from 'next/link';
// DISABLED: Ad components
// import { HeaderAd, InContentAd, SidebarAd } from '@/components/AdSense';
// import BuyMeCoffeeButton from '@/components/BuyMeCoffeeButton'; // TODO: Enable later
import AnswerRenderer from '@/components/AnswerRenderer';
import questionsData from '../../../../data/questions.json';
import { QuestionsData, Question } from '@/types/question';
import { categoryToSlug, getPrimaryCategory } from '@/lib/categoryUtils';
import { siteConfig } from '@/config/site';

const data = questionsData as QuestionsData;

export function generateStaticParams() {
  return data.questions.map((question) => ({
    id: question.id.toString(),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const question = data.questions.find((q) => q.id === parseInt(id));

  if (!question) {
    return {
      title: 'Question Not Found',
    };
  }

  return {
    title: `${question.question} - Flutter Interview Question #${question.id}`,
    description: question.answer
      ? question.answer.substring(0, 160)
      : `Learn about ${question.question}. Part of our comprehensive Flutter interview preparation resource.`,
    openGraph: {
      title: question.question,
      description: `Flutter Interview Question #${question.id} - ${getPrimaryCategory(question)}`,
      type: 'article',
    },
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const questionId = parseInt(id);
  const question = data.questions.find((q) => q.id === questionId);

  if (!question) {
    notFound();
  }

  const currentIndex = data.questions.findIndex((q) => q.id === questionId);
  const prevQuestion = currentIndex > 0 ? data.questions[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex < data.questions.length - 1 ? data.questions[currentIndex + 1] : null;

  // Find related questions that share at least one category
  const relatedQuestions = data.questions
    .filter((q) => {
      if (q.id === question.id) return false;
      // Check if any category matches
      return q.categories.some((cat) => question.categories.includes(cat));
    })
    .slice(0, 5);

  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  // Generate FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": question.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": question.answer || "This question is part of our comprehensive Flutter interview preparation resource. A detailed answer will be added soon."
      }
    }]
  };

  // Generate Breadcrumb Schema for SEO
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${siteConfig.url}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": getPrimaryCategory(question),
        "item": `${siteConfig.url}/category/${categoryToSlug(getPrimaryCategory(question))}/`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `Question #${question.id}`,
        "item": `${siteConfig.url}/questions/${question.id}/`
      }
    ]
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* DISABLED: <HeaderAd /> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Breadcrumb */}
            <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-primary-600">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href={`/category/${categoryToSlug(getPrimaryCategory(question))}`}
                className="hover:text-primary-600"
              >
                {getPrimaryCategory(question)}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900">Question #{question.id}</li>
          </ol>
        </nav>

        {/* Question Card */}
        <article className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-sm font-semibold text-gray-500">
                Question #{question.id}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  difficultyColors[question.difficulty]
                }`}
              >
                {question.difficulty}
              </span>
              {question.categories.map((category, index) => (
                <Link
                  key={index}
                  href={`/category/${categoryToSlug(category)}/`}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
                >
                  {category}
                </Link>
              ))}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {question.question}
            </h1>

            {question.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {question.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Answer */}
          {question.answer ? (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Answer</h2>

              <AnswerRenderer answer={question.answer} />

              {/* Buy Me a Coffee CTA - Only shown for answered questions */}
              {/* TODO: Enable later */}
              {/* <div className="not-prose mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Found this answer helpful? ☕
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Support this free resource and help me add more detailed answers!
                    </p>
                  </div>
                  <BuyMeCoffeeButton username={siteConfig.author.bmcUsername} />
                </div>
              </div> */}
            </div>
          ) : (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
              <p className="text-sm text-yellow-800">
                <strong>Answer coming soon!</strong> This question is part of our growing
                collection. Check back later for a detailed answer.
              </p>
            </div>
          )}

          {/* Resources */}
          {question.resources.length > 0 && (
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Additional Resources
              </h3>
              <ul className="space-y-2">
                {question.resources.map((resource, index) => {
                  const url = typeof resource === 'string' ? resource : resource.url;
                  const title = typeof resource === 'string' ? resource : resource.title;
                  return (
                    <li key={index}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 flex items-center gap-2"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </article>

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center">
          {prevQuestion ? (
            <Link
              href={`/questions/${prevQuestion.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-500">Previous</div>
                <div className="text-sm font-medium text-gray-900 line-clamp-1">
                  {prevQuestion.question}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextQuestion ? (
            <Link
              href={`/questions/${nextQuestion.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="text-right">
                <div className="text-xs text-gray-500">Next</div>
                <div className="text-sm font-medium text-gray-900 line-clamp-1">
                  {nextQuestion.question}
                </div>
              </div>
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>

        {/* DISABLED: In-content Ad */}
        {/* <div className="my-8">
          <InContentAd />
        </div> */}

        {/* Related Questions */}
        {relatedQuestions.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Related Questions
            </h2>
            <div className="space-y-4">
              {relatedQuestions.map((relatedQ) => (
                <Link
                  key={relatedQ.id}
                  href={`/questions/${relatedQ.id}`}
                  className="block p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="text-sm text-gray-500">
                        #{relatedQ.id}
                      </span>
                      <h3 className="text-lg font-medium text-gray-900 mt-1">
                        {relatedQ.question}
                      </h3>
                    </div>
                    <span
                      className={`ml-4 px-2 py-1 rounded-full text-xs font-semibold ${
                        difficultyColors[relatedQ.difficulty]
                      }`}
                    >
                      {relatedQ.difficulty}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
          </div>

          {/* DISABLED: Right Sidebar - Sticky Ad (Desktop Only) */}
          {/* <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
              <SidebarAd />
            </div>
          </aside> */}
        </div>
      </div>
    </div>
  );
}
