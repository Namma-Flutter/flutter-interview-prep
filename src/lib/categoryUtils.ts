import { Question } from '@/types/question';

/**
 * Recalculates category counts from an array of questions.
 * Each question can belong to multiple categories, so the sum of all counts
 * may be greater than the total number of questions.
 *
 * @param questions - Array of questions to count
 * @returns Map of category names to their counts
 */
export function recalculateCategoryCounts(questions: Question[]): Map<string, number> {
  const categoryMap = new Map<string, number>();

  questions.forEach(question => {
    question.categories.forEach(category => {
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    });
  });

  return categoryMap;
}

/**
 * Checks if a question belongs to a specific category.
 *
 * @param question - The question to check
 * @param categorySlug - The category slug to match against
 * @returns true if the question has the category
 */
export function questionHasCategory(question: Question, categorySlug: string): boolean {
  return question.categories.some(cat =>
    cat.toLowerCase().replace(/\s+/g, '-').replace(/[&]/g, 'and').replace(/\//g, '-') === categorySlug
  );
}

/**
 * Converts a category name to a URL-friendly slug.
 *
 * @param categoryName - The category name to slugify
 * @returns URL-friendly slug
 */
export function categoryToSlug(categoryName: string): string {
  return categoryName.toLowerCase().replace(/\s+/g, '-').replace(/[&]/g, 'and').replace(/\//g, '-');
}

/**
 * Gets the primary category (first category) for display purposes.
 * Used in breadcrumbs and other single-category contexts.
 *
 * @param question - The question to get the primary category from
 * @returns The first category or empty string if none exist
 */
export function getPrimaryCategory(question: Question): string {
  return question.categories[0] || '';
}
