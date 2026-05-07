import Link from 'next/link';
import { Question } from '@/types/question';
import { categoryToSlug } from '@/lib/categoryUtils';

interface QuestionCardProps {
  question: Question;
  showAnswer?: boolean;
}

export default function QuestionCard({ question, showAnswer = false }: QuestionCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-sm font-semibold text-gray-500">#{question.id}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${difficultyColors[question.difficulty]}`}>
              {question.difficulty}
            </span>
            {question.categories.slice(0, 3).map((category, index) => (
              <Link
                key={index}
                href={`/category/${categoryToSlug(category)}/`}
                className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors"
              >
                {category}
              </Link>
            ))}
            {question.categories.length > 3 && (
              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                +{question.categories.length - 3} more
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {question.question}
          </h3>

          {question.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {question.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {showAnswer && question.answer && (
            <div className="mt-4 prose prose-sm max-w-none">
              <div className="text-gray-700 whitespace-pre-wrap">{question.answer}</div>
            </div>
          )}

          <div className="flex items-center gap-3 mt-4">
            <Link
              href={`/questions/${question.id}`}
              className="text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View Details →
            </Link>

            {question.hasCode && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Code
              </span>
            )}

            {question.hasLinks && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
                Resources
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
