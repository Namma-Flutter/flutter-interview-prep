import { notFound } from 'next/navigation';
import Link from 'next/link';
import QuestionCard from '@/components/QuestionCard';
// DISABLED: Ad components
// import { HeaderAd, InContentAd, SidebarAd } from '@/components/AdSense';
import questionsData from '../../../../data/questions.json';
import { QuestionsData } from '@/types/question';
import { questionHasCategory } from '@/lib/categoryUtils';
import { siteConfig } from '@/config/site';

const data = questionsData as QuestionsData;

export function generateStaticParams() {
  return data.categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = data.categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} - Flutter Interview Questions`,
    description: category.description,
    openGraph: {
      title: `${category.name} Interview Questions`,
      description: `${category.count} questions about ${category.name}`,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = data.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryQuestions = data.questions.filter((q) => questionHasCategory(q, slug));

  // Group by difficulty
  const easyQuestions = categoryQuestions.filter((q) => q.difficulty === 'Easy');
  const mediumQuestions = categoryQuestions.filter((q) => q.difficulty === 'Medium');
  const hardQuestions = categoryQuestions.filter((q) => q.difficulty === 'Hard');

  // Generate CollectionPage Schema for SEO
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${category.name} Interview Questions`,
    "description": category.description,
    "url": `${siteConfig.url}/category/${slug}/`,
    "breadcrumb": {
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
          "name": category.name,
          "item": `${siteConfig.url}/category/${slug}/`
        }
      ]
    },
    "numberOfItems": category.count,
    "itemListElement": categoryQuestions.slice(0, 10).map((q, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `${siteConfig.url}/questions/${q.id}/`,
      "name": q.question
    }))
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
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
            <li className="text-gray-900">{category.name}</li>
          </ol>
        </nav>

        {/* Category Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
          <p className="text-lg text-gray-600 mb-6">{category.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{easyQuestions.length}</div>
              <div className="text-sm text-gray-600">Easy Questions</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-yellow-600">{mediumQuestions.length}</div>
              <div className="text-sm text-gray-600">Medium Questions</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-red-600">{hardQuestions.length}</div>
              <div className="text-sm text-gray-600">Hard Questions</div>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {/* Easy Questions */}
          {easyQuestions.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-2 h-8 bg-green-500 rounded mr-3"></span>
                Easy Questions ({easyQuestions.length})
              </h2>
              <div className="space-y-4">
                {easyQuestions.map((question, index) => (
                  <div key={question.id}>
                    <QuestionCard question={question} />
                    {/* DISABLED: {(index + 1) % 7 === 0 && <InContentAd />} */}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Medium Questions */}
          {mediumQuestions.length > 0 && (
            <section className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-2 h-8 bg-yellow-500 rounded mr-3"></span>
                Medium Questions ({mediumQuestions.length})
              </h2>
              <div className="space-y-4">
                {mediumQuestions.map((question, index) => (
                  <div key={question.id}>
                    <QuestionCard question={question} />
                    {/* DISABLED: {(index + 1) % 7 === 0 && <InContentAd />} */}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Hard Questions */}
          {hardQuestions.length > 0 && (
            <section className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-2 h-8 bg-red-500 rounded mr-3"></span>
                Hard Questions ({hardQuestions.length})
              </h2>
              <div className="space-y-4">
                {hardQuestions.map((question, index) => (
                  <div key={question.id}>
                    <QuestionCard question={question} />
                    {/* DISABLED: {(index + 1) % 7 === 0 && <InContentAd />} */}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Other Categories */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Other Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.categories
              .filter((c) => c.slug !== slug)
              .slice(0, 9)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}/`}
                  className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-1">{cat.name}</h3>
                  <p className="text-sm text-gray-600">{cat.count} questions</p>
                </Link>
              ))}
          </div>
        </div>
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
